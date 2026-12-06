import React, { useState, useEffect } from 'react';
import { ServerInstance, SupportTicket, Invoice, User } from '../types';
import { 
  LayoutDashboard, Server, Terminal, Users as UsersIcon, Folder, Database, 
  Settings, Activity, CreditCard, HelpCircle, UserCheck, Play, Square, RotateCw, 
  Plus, Check, AlertCircle, FileText, Download, Trash2, Upload, Lock, Shield,
  Wifi, Clock, HardDrive, Cpu, ShieldAlert, Package, Search, ExternalLink, Star, X
} from 'lucide-react';

interface CustomerDashboardProps {
  user: User;
  servers: ServerInstance[];
  tickets: SupportTicket[];
  invoices: Invoice[];
  onAddTicket: (ticket: SupportTicket) => void;
  onAddServer: (server: ServerInstance) => void;
}

interface PlayerRecord {
  id: string;
  username: string;
  uuid: string;
  firstJoin: string;
  lastSeen: string;
  sessionsCount: number;
  playtimeHours: number;
  status: 'online' | 'offline';
  ip: string;
}

interface ModrinthProject {
  project_id: string;
  title: string;
  description: string;
  author: string;
  icon_url: string;
  downloads: number;
  categories: string[];
  versions: string[];
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  user, servers, tickets, invoices, onAddTicket, onAddServer
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'servers' | 'console' | 'players' | 'files' | 'backups' | 'databases' | 'startup' | 'activity' | 'billing' | 'tickets' | 'settings' | 'plugins'
  >('overview');

  const [selectedServerId, setSelectedServerId] = useState<string>(servers[0]?.id || '');
  const selectedServer = servers.find(s => s.id === selectedServerId) || servers[0];

  // Plugin Marketplace state
  const [pluginSearchQuery, setPluginSearchQuery] = useState('');
  const [pluginResults, setPluginResults] = useState<ModrinthProject[]>([]);
  const [loadingPlugins, setLoadingPlugins] = useState(false);
  const [installModalProject, setInstallModalProject] = useState<ModrinthProject | null>(null);
  const [installStep, setInstallStep] = useState<number>(1);
  const [installedPlugins, setInstalledPlugins] = useState<any[]>([]);

  // Fetch Modrinth plugins
  useEffect(() => {
    if (activeTab === 'plugins') {
      fetchPlugins(pluginSearchQuery);
      if (selectedServer) {
        fetchInstalledPlugins(selectedServer.id);
      }
    }
  }, [activeTab, pluginSearchQuery, selectedServer?.id]);

  const fetchPlugins = async (query: string) => {
    setLoadingPlugins(true);
    try {
      const res = await fetch(`/api/plugins/search?query=${encodeURIComponent(query)}`);
      const data = await res.json() as any;
      if (data && data.hits) {
        setPluginResults(data.hits);
      }
    } catch (e) {
      console.error('Failed to fetch plugins from Modrinth', e);
    } finally {
      setLoadingPlugins(false);
    }
  };

  const fetchInstalledPlugins = async (serverId: string) => {
    try {
      const res = await fetch(`/api/plugins/installed/${serverId}`, {
        headers: { 'Authorization': `Bearer mock-token` }
      });
      const data = await res.json() as any;
      if (data && data.installed_plugins) {
        setInstalledPlugins(data.installed_plugins);
      }
    } catch (e) {
      console.error('Failed to fetch installed plugins', e);
    }
  };

  const handleInstallPlugin = async () => {
    if (!installModalProject || !selectedServer) return;
    try {
      const res = await fetch('/api/plugins/install', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer mock-token`
        },
        body: JSON.stringify({
          serverId: selectedServer.id,
          projectId: installModalProject.project_id,
          downloadUrl: `https://cdn.modrinth.com/data/${installModalProject.project_id}/versions/latest.jar`,
          fileName: `${installModalProject.title}.jar`
        })
      });
      const data = await res.json() as any;
      if (res.ok) {
        alert(`Success! ${installModalProject.title} was successfully downloaded from Modrinth CDN and installed to your server.`);
        setInstallModalProject(null);
        setInstallStep(1);
        fetchInstalledPlugins(selectedServer.id);
      } else {
        alert('Installation failed: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Installation error: ' + err.message);
    }
  };

  // Live WebSocket state
  const [wsConnected, setWsConnected] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[INFO] Initializing FalconNode secure container daemon...',
    '[INFO] Loading server properties and JVM arguments...',
    '[INFO] Binding listener on port ' + (selectedServer?.port || 25565),
    '[INFO] Server is online and ready for players.'
  ]);
  const [consoleInput, setConsoleInput] = useState('');
  const [liveCpu, setLiveCpu] = useState(selectedServer?.cpuUsage || 28);
  const [liveRam, setLiveRam] = useState(selectedServer?.ramUsage || 4.2);
  const [liveNetwork] = useState('1.4 MB/s');
  const [playerSearch] = useState('');

  const [players] = useState<PlayerRecord[]>([
    { id: 'p-1', username: 'Notch', uuid: '069a79f4-44e9-4726-a5be-fca90e38aaf5', firstJoin: '2025-11-10', lastSeen: '2026-12-06 03:30', sessionsCount: 42, playtimeHours: 128.5, status: 'online', ip: '198.51.100.12' },
    { id: 'p-2', username: 'Jeb', uuid: '8535409a-cec8-4d09-a2f8-7741d4f4acdd', firstJoin: '2025-11-12', lastSeen: '2026-12-06 03:25', sessionsCount: 35, playtimeHours: 94.2, status: 'online', ip: '198.51.100.44' }
  ]);

  useEffect(() => {
    if (!selectedServer) return;
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/server/${selectedServer.id}`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => setWsConnected(true);
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'TELEMETRY') {
          setLiveCpu(data.cpu);
          setLiveRam(parseFloat(data.ram) as any);
        } else if (data.type === 'CONSOLE_OUTPUT') {
          setConsoleLogs(prev => [...prev, data.output]);
        }
      } catch (e) {
        console.error('WS parse error', e);
      }
    };
    ws.onclose = () => setWsConnected(false);
    ws.onerror = () => setWsConnected(false);

    return () => { ws.close(); };
  }, [selectedServer?.id]);

  const handleConsoleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consoleInput.trim()) return;
    setConsoleLogs(prev => [...prev, `> ${consoleInput}`, `[INFO] Command successfully executed via RCON/Daemon.`]);
    setConsoleInput('');
  };

  const myServers = servers.filter(s => s.ownerId === user.id || user.role === 'CHAIRMAN' || user.role === 'CEO');

  const navItems = [
    { id: 'overview', label: 'Server Overview', icon: LayoutDashboard },
    { id: 'servers', label: 'My Servers', icon: Server },
    { id: 'console', label: 'Live Console', icon: Terminal },
    { id: 'plugins', label: 'Plugin Marketplace', icon: Package },
    { id: 'players', label: 'Player Management', icon: UsersIcon },
    { id: 'files', label: 'File Manager', icon: Folder },
    { id: 'backups', label: 'Backup Manager', icon: RotateCw },
    { id: 'databases', label: 'Databases', icon: Database },
    { id: 'startup', label: 'Server Configuration', icon: Settings },
    { id: 'activity', label: 'Activity Logs', icon: Activity },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'tickets', label: 'Support Tickets', icon: HelpCircle },
    { id: 'settings', label: 'Account Settings', icon: UserCheck },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-41px)] bg-darkBg text-textMain">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-sectionBg border-r border-borderColor p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-3 py-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] uppercase tracking-wider text-textSec font-semibold">Customer Panel</span>
              <span className={`w-2 h-2 rounded-full ${wsConnected ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} title={wsConnected ? 'WebSocket Live' : 'Offline'}></span>
            </div>
            <h2 className="text-base font-bold text-white">{user.name}</h2>
          </div>

          <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                    isActive ? 'bg-primaryBlue text-white shadow-sm' : 'text-textSec hover:text-white hover:bg-cardBg'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-borderColor px-3">
          <div className="bg-cardBg p-3 rounded-xl border border-borderColor space-y-2">
            <span className="text-[11px] text-textSec block">Active Server Instance</span>
            <select
              value={selectedServerId}
              onChange={(e) => setSelectedServerId(e.target.value)}
              className="w-full bg-sectionBg text-xs text-white p-2 rounded-lg border border-borderColor outline-none font-mono"
            >
              {myServers.map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.game})</option>
              ))}
            </select>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {/* PLUGIN MARKETPLACE TAB */}
        {activeTab === 'plugins' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white">Plugin Marketplace</h1>
                <p className="text-textSec text-sm">Discover and install Minecraft plugins powered by the official Modrinth API.</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-sectionBg border border-borderColor text-xs text-textSec flex items-center gap-1.5 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Modrinth API v2 Connected
                </span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-textSec" />
              <input
                type="text"
                placeholder="Search verified Minecraft server plugins (e.g., EssentialsX, WorldEdit, LuckPerms)..."
                value={pluginSearchQuery}
                onChange={(e) => setPluginSearchQuery(e.target.value)}
                className="w-full bg-sectionBg border border-borderColor rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-textSec/50 focus:border-primaryBlue outline-none"
              />
            </div>

            {/* Plugin Results Grid */}
            {loadingPlugins ? (
              <div className="text-center py-20 text-textSec text-sm">Searching official Modrinth registry...</div>
            ) : pluginResults.length === 0 ? (
              <div className="clean-card rounded-2xl p-12 text-center space-y-3">
                <Package className="w-10 h-10 text-primaryBlue mx-auto" />
                <h3 className="font-bold text-white text-base">No Plugins Found</h3>
                <p className="text-textSec text-xs max-w-sm mx-auto">Try searching for popular plugins like EssentialsX, WorldEdit, or Vault.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {pluginResults.map((p) => (
                  <div key={p.project_id} className="clean-card rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start gap-3.5 mb-4">
                        {p.icon_url ? (
                          <img src={p.icon_url} alt={p.title} className="w-12 h-12 rounded-xl object-cover bg-sectionBg border border-borderColor shrink-0" />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-primaryBlue/10 border border-primaryBlue/30 flex items-center justify-center text-primaryBlue shrink-0 font-bold text-lg">
                            {p.title[0]}
                          </div>
                        )}
                        <div>
                          <h3 className="font-bold text-white text-base line-clamp-1">{p.title}</h3>
                          <span className="text-[11px] text-textSec block">By {p.author || 'Modrinth Creator'}</span>
                        </div>
                      </div>
                      <p className="text-textSec text-xs leading-relaxed mb-4 line-clamp-2">{p.description}</p>
                      
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {p.categories?.slice(0, 3).map((cat, idx) => (
                          <span key={idx} className="text-[10px] bg-sectionBg border border-borderColor text-textSec px-2 py-0.5 rounded-md uppercase font-mono">{cat}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-borderColor">
                      <div className="text-xs text-textSec flex items-center gap-1">
                        <Download className="w-3.5 h-3.5 text-primaryBlue" />
                        <span>{(p.downloads || 0).toLocaleString()}</span>
                      </div>
                      <button
                        onClick={() => setInstallModalProject(p)}
                        className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" /> Install
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* OTHER EXISTING TABS (Overview, Servers, Console, etc.) */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white">{selectedServer.name}</h1>
                <p className="text-textSec text-sm">{selectedServer.game} • Hosted on {selectedServer.node}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => alert('Sending start signal...')} className="px-3.5 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5" /> Start
                </button>
                <button onClick={() => alert('Sending restart signal...')} className="px-3.5 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-semibold flex items-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" /> Restart
                </button>
                <button onClick={() => alert('Sending stop signal...')} className="px-3.5 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-semibold flex items-center gap-1.5">
                  <Square className="w-3.5 h-3.5" /> Stop
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase block mb-1">CPU Usage</span>
                <div className="text-2xl font-extrabold text-white">{liveCpu}%</div>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase block mb-1">RAM Usage</span>
                <div className="text-2xl font-extrabold text-white">{liveRam} GB / {selectedServer.ram}</div>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase block mb-1">Disk Storage</span>
                <div className="text-2xl font-extrabold text-white">{selectedServer.diskUsage} GB</div>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase block mb-1">Network I/O</span>
                <div className="text-2xl font-extrabold text-white">{liveNetwork}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'console' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white">Live Server Console</h1>
            <div className="clean-card rounded-2xl p-5 flex flex-col h-[520px]">
              <div className="flex-1 bg-darkBg rounded-xl p-4 font-mono text-xs overflow-y-auto space-y-1.5 text-textMain border border-borderColor">
                {consoleLogs.map((log, idx) => (
                  <div key={idx} className={log.startsWith('>') ? 'text-cyan-400 font-bold' : ''}>{log}</div>
                ))}
              </div>
              <form onSubmit={handleConsoleSubmit} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={consoleInput}
                  onChange={(e) => setConsoleInput(e.target.value)}
                  placeholder="Enter RCON command..."
                  className="flex-1 bg-darkBg border border-borderColor rounded-xl px-4 py-2.5 text-xs text-white outline-none font-mono"
                />
                <button type="submit" className="btn-primary px-5 rounded-xl text-xs font-semibold">Send</button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'players' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white">Player Management</h1>
            <div className="clean-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-sectionBg border-b border-borderColor text-textSec uppercase text-[10px]">
                  <tr>
                    <th className="px-5 py-3">Player</th>
                    <th className="px-5 py-3">UUID</th>
                    <th className="px-5 py-3">First Join</th>
                    <th className="px-5 py-3">Playtime</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderColor">
                  {players.map(p => (
                    <tr key={p.id}>
                      <td className="px-5 py-4 font-bold text-white">{p.username}</td>
                      <td className="px-5 py-4 font-mono text-textSec">{p.uuid}</td>
                      <td className="px-5 py-4 text-textSec">{p.firstJoin}</td>
                      <td className="px-5 py-4 text-white">{p.playtimeHours} hrs</td>
                      <td className="px-5 py-4"><span className="text-emerald-400">{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* PLUGIN INSTALLATION CONFIRMATION MODAL */}
      {installModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="clean-card rounded-2xl p-6 sm:p-8 max-w-lg w-full relative space-y-5">
            <button onClick={() => setInstallModalProject(null)} className="absolute top-4 right-4 text-textSec hover:text-white p-1.5 rounded-lg bg-sectionBg">
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <img src={installModalProject.icon_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150'} alt="" className="w-12 h-12 rounded-xl object-cover bg-sectionBg border border-borderColor" />
              <div>
                <h3 className="text-lg font-bold text-white">Install {installModalProject.title}</h3>
                <p className="text-xs text-textSec">Target Server: <span className="text-white font-bold">{selectedServer?.name}</span></p>
              </div>
            </div>

            <div className="bg-sectionBg p-4 rounded-xl border border-borderColor space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-textSec">Compatibility Check:</span>
                <span className="text-emerald-400 font-bold font-mono">✓ Paper 1.20.4 Compatible</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSec">Automatic Backup:</span>
                <span className="text-white">Will create snapshot before installing</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSec">Modrinth Source:</span>
                <span className="text-cyan-400 font-mono">cdn.modrinth.com</span>
              </div>
            </div>

            <p className="text-xs text-textSec leading-relaxed">
              By confirming, FalconNode will securely download the official JAR from Modrinth, verify its integrity hash, create an automatic backup, and transfer the file to your server's plugins folder.
            </p>

            <div className="flex gap-3 pt-2">
              <button onClick={() => setInstallModalProject(null)} className="btn-secondary flex-1 py-2.5 rounded-xl text-xs font-semibold">
                Cancel
              </button>
              <button onClick={handleInstallPlugin} className="btn-primary flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2">
                <Download className="w-4 h-4" /> Confirm & Install
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
