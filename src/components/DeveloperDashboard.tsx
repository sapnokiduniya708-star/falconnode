import React, { useState } from 'react';
import { User, NodeStatus } from '../types';
import { Code, Globe, Cpu, FileText, CheckCircle, Activity } from 'lucide-react';

interface DeveloperDashboardProps {
  user: User;
  nodes: NodeStatus[];
}

export const DeveloperDashboard: React.FC<DeveloperDashboardProps> = ({ user, nodes }) => {
  const [activeTab, setActiveTab] = useState<'infrastructure' | 'nodes' | 'logs' | 'api' | 'deployments' | 'health'>('infrastructure');

  const navItems = [
    { id: 'infrastructure', label: 'Infrastructure', icon: Globe },
    { id: 'nodes', label: 'Node Status', icon: Cpu },
    { id: 'logs', label: 'Technical Logs', icon: FileText },
    { id: 'api', label: 'API Status', icon: Code },
    { id: 'deployments', label: 'Deployment Info', icon: CheckCircle },
    { id: 'health', label: 'System Health', icon: Activity },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-41px)] bg-darkBg text-textMain">
      <aside className="w-full lg:w-64 bg-sectionBg border-r border-borderColor p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-3 py-2 bg-purpleAccent/10 border border-purpleAccent/20 rounded-xl">
            <span className="text-[11px] uppercase tracking-wider text-purpleAccent font-bold block">Engineering</span>
            <h2 className="text-base font-bold text-white">DEVELOPER DASHBOARD</h2>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                    isActive ? 'bg-purpleAccent text-white shadow-sm' : 'text-textSec hover:text-white hover:bg-cardBg'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto space-y-6">
        <h1 className="text-2xl font-bold text-white capitalize">{activeTab.replace('_', ' ')}</h1>
        <p className="text-textSec text-sm">Engineering telemetry and node infrastructure status.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {nodes.map(n => (
            <div key={n.id} className="clean-card rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-white text-base">{n.name}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded font-mono uppercase ${n.status === 'online' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  {n.status}
                </span>
              </div>
              <p className="text-xs text-textSec">Location: {n.location} • Active Instances: {n.activeServers}</p>
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between text-textSec mb-1">
                    <span>CPU Load ({n.cpuLoad}%)</span>
                  </div>
                  <div className="w-full bg-sectionBg h-2 rounded-full overflow-hidden border border-borderColor">
                    <div className="bg-primaryBlue h-full" style={{ width: `${n.cpuLoad}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-textSec mb-1">
                    <span>RAM Load ({n.ramLoad}%)</span>
                  </div>
                  <div className="w-full bg-sectionBg h-2 rounded-full overflow-hidden border border-borderColor">
                    <div className="bg-purpleAccent h-full" style={{ width: `${n.ramLoad}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
