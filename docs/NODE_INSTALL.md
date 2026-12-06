# FalconNode Node Installation & Security Guide

This document describes how to securely provision a FalconNode game hosting node and connect it to the FalconNode Control API.

---

## 1. System Prerequisites

- **OS**: Ubuntu 22.04 LTS / Debian 12 (64-bit)
- **Hardware**: Minimum 4 CPU Cores, 16 GB RAM, NVMe SSD storage.
- **Docker Engine**: Version 24.0+ installed.

---

## 2. Secure Docker Daemon Configuration

Never expose the Docker socket (`/var/run/docker.sock`) directly to the public internet. Ensure unix socket permissions are restricted to the `docker` system group.

Create `/etc/docker/daemon.json`:
```json
{
  "live-restore": true,
  "userland-proxy": false,
  "no-new-privileges": true,
  "icc": false
}
```

Restart Docker service:
```bash
sudo systemctl restart docker
```

---

## 3. Node Agent Installation

1. Clone or copy the FalconNode agent files to `/opt/falconnode-agent`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `/opt/falconnode-agent/.env`:
   ```env
   CONTROL_API_URL="https://control.falconnode.com"
   NODE_KEY="your-secure-node-shared-secret"
   NODE_NAME="Node-US-East-01"
   RUN_AGENT="true"
   ```
4. Set up systemd service `/etc/systemd/system/falconnode-agent.service`:
   ```ini
   [Unit]
   Description=FalconNode Game Hosting Node Agent
   After=network.target docker.service
   Requires=docker.service

   [Service]
   Type=simple
   User=root
   WorkingDirectory=/opt/falconnode-agent
   ExecStart=/usr/bin/npx tsx agent/agent.ts
   Restart=always
   RestartSec=10

   [Install]
   WantedBy=multi-user.target
   ```
5. Enable and start the service:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable falconnode-agent
   sudo systemctl start falconnode-agent
   ```

---

## 4. Security Architecture

- **Isolation**: Every game server runs in its own dedicated Docker container with strict memory limits and CPU shares.
- **Capabilities**: Dangerous Linux capabilities (`CAP_SYS_ADMIN`, `PRIVILEGED`) are permanently dropped (`CapDrop: ['ALL']`).
- **Filesystem**: Containers run with read-only root filesystems where applicable and dedicated volume mounts.
- **No Arbitrary Shell**: Customers never have direct SSH or shell access to the host node; all interactions go through authenticated Control API endpoints and restricted game consoles.
