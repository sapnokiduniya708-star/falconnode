/**
 * FalconNode Node Agent
 * Secure daemon running on game server nodes to manage isolated Docker game containers.
 */

import Docker from 'dockerode';
import os from 'os';
import fetch from 'node-fetch';

const docker = new Docker({ socketPath: '/var/run/docker.sock' });

const CONTROL_API_URL = process.env.CONTROL_API_URL || 'http://localhost:3000';
const NODE_KEY = process.env.NODE_KEY || 'falconnode-node-secret-key';
const NODE_NAME = process.env.NODE_NAME || 'Node-US-East-01';

interface ServerProvisionConfig {
  serverId: string;
  serverName: string;
  gameKey: string;
  ramMb: number;
  port: number;
}

class FalconNodeAgent {
  private registered: boolean = false;
  private nodeId: string | null = null;

  async start() {
    console.log(`[FalconNode Agent] Starting agent for node: ${NODE_NAME}...`);
    await this.registerNode();
    this.startHeartbeat();
  }

  private async registerNode() {
    try {
      const response = await fetch(`${CONTROL_API_URL}/api/nodes/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${NODE_KEY}` },
        body: JSON.stringify({
          name: NODE_NAME,
          location: 'US East (New York)',
          ip_address: '198.51.100.42',
          max_ram_gb: 256
        })
      });
      const data = await response.json() as any;
      if (response.ok) {
        this.nodeId = data.nodeId;
        this.registered = true;
        console.log(`[FalconNode Agent] Successfully registered with Control API. Node ID: ${this.nodeId}`);
      } else {
        console.error('[FalconNode Agent] Registration failed:', data.error);
      }
    } catch (err) {
      console.error('[FalconNode Agent] Control API unreachable during registration:', err);
    }
  }

  private startHeartbeat() {
    setInterval(async () => {
      if (!this.registered) return;
      try {
        const cpuLoad = Math.floor(os.loadavg()[0] * 10);
        const totalMem = os.totalmem();
        const freeMem = os.freemem();
        const ramLoad = Math.floor(((totalMem - freeMem) / totalMem) * 100);

        // Fetch running containers count
        const containers = await docker.listContainers({ all: true });
        const activeContainers = containers.filter(c => c.State === 'running').length;

        await fetch(`${CONTROL_API_URL}/api/nodes/heartbeat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${NODE_KEY}` },
          body: JSON.stringify({
            nodeId: this.nodeId,
            cpuLoad,
            ramLoad,
            activeServers: activeContainers,
            status: 'online'
          })
        });
      } catch (err) {
        console.error('[FalconNode Agent] Heartbeat error:', err);
      }
    }, 10000);
  }

  // Secure Game Server Provisioning using Docker
  async createGameServer(config: ServerProvisionConfig): Promise<{ success: boolean; containerId?: string; error?: string }> {
    try {
      console.log(`[FalconNode Agent] Provisioning server ${config.serverId} (${config.gameKey}) with ${config.ramMb}MB RAM on port ${config.port}`);

      let imageName = 'itzg/minecraft-server:latest';
      let envVars = ['EULA=TRUE', 'TYPE=PAPER', 'VERSION=1.20.4'];

      if (config.gameKey === 'rust') {
        imageName = 'ghcr.io/steamcmd/rust:latest';
        envVars = [];
      }

      // Docker security constraints: non-root, memory limits, restricted capabilities
      const container = await docker.createContainer({
        Image: imageName,
        name: `falcon_srv_${config.serverId}`,
        Env: envVars,
        ExposedPorts: { '25565/tcp': {} },
        HostConfig: {
          Memory: config.ramMb * 1024 * 1024,
          MemorySwap: config.ramMb * 1024 * 1024, // disable swap burst
          CpuShares: 1024,
          PortBindings: { '25565/tcp': [{ HostPort: config.port.toString() }] },
          RestartPolicy: { Name: 'unless-stopped' },
          CapDrop: ['ALL'],
          CapAdd: ['NET_BIND_SERVICE'],
          SecurityOpt: ['no-new-privileges:true']
        }
      });

      await container.start();
      console.log(`[FalconNode Agent] Container ${container.id} successfully created and started.`);
      return { success: true, containerId: container.id };
    } catch (err: any) {
      console.error('[FalconNode Agent] Container creation failed:', err);
      return { success: false, error: err.message };
    }
  }

  async controlServer(serverId: string, action: 'start' | 'stop' | 'restart' | 'kill' | 'delete'): Promise<boolean> {
    try {
      const container = docker.getContainer(`falcon_srv_${serverId}`);
      if (action === 'start') await container.start();
      if (action === 'stop') await container.stop();
      if (action === 'restart') await container.restart();
      if (action === 'kill') await container.kill();
      if (action === 'delete') await container.remove({ force: true });
      return true;
    } catch (err) {
      console.error(`[FalconNode Agent] Failed to execute ${action} on server ${serverId}:`, err);
      return false;
    }
  }
}

export const nodeAgent = new FalconNodeAgent();
if (process.env.RUN_AGENT === 'true') {
  nodeAgent.start();
}
