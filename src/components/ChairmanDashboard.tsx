import React, { useState } from 'react';
import { User, ServerInstance, SupportTicket, NodeStatus } from '../types';
import { 
  Shield, Users, Server, DollarSign, Cpu, HelpCircle, Bell, FileText, 
  Settings, Lock, Activity, Check, Plus, AlertTriangle, Globe
} from 'lucide-react';

interface ChairmanDashboardProps {
  user: User;
  users: User[];
  servers: ServerInstance[];
  tickets: SupportTicket[];
  nodes: NodeStatus[];
}

export const ChairmanDashboard: React.FC<ChairmanDashboardProps> = ({
  user, users, servers, tickets, nodes
}) => {
  const [activeTab, setActiveTab] = useState<
    'overview' | 'customers' | 'servers' | 'staff' | 'roles' | 'orders' | 'payments' | 'plans' | 'nodes' | 'infrastructure' | 'tickets' | 'announcements' | 'logs' | 'security' | 'settings'
  >('overview');

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Shield },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'servers', label: 'All Servers', icon: Server },
    { id: 'staff', label: 'Staff Management', icon: Users },
    { id: 'roles', label: 'Role Management', icon: Lock },
    { id: 'orders', label: 'Orders', icon: DollarSign },
    { id: 'payments', label: 'Payments', icon: DollarSign },
    { id: 'plans', label: 'Hosting Plans', icon: Server },
    { id: 'nodes', label: 'Game Nodes', icon: Cpu },
    { id: 'infrastructure', label: 'Infrastructure', icon: Globe },
    { id: 'tickets', label: 'Support Tickets', icon: HelpCircle },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'logs', label: 'Audit Logs', icon: FileText },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-41px)] bg-darkBg text-textMain">
      <aside className="w-full lg:w-64 bg-sectionBg border-r border-borderColor p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-xl">
            <span className="text-[11px] uppercase tracking-wider text-red-400 font-bold block">Executive Level</span>
            <h2 className="text-base font-bold text-white">CHAIRMAN DASHBOARD</h2>
          </div>

          <nav className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-textSec hover:text-white hover:bg-cardBg'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-borderColor px-3">
          <div className="flex items-center gap-2 text-xs text-textSec">
            <Shield className="w-4 h-4 text-red-400" />
            <span>Master Governance Access</span>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Chairman Governance Overview</h1>
              <p className="text-textSec text-sm">Global oversight of FalconNode international operations, nodes, and executive staff.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Total Users</span>
                <span className="text-3xl font-extrabold text-white">{users.length}</span>
                <span className="text-[11px] text-emerald-400 block mt-1">+12% this month</span>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Active Servers</span>
                <span className="text-3xl font-extrabold text-primaryBlue">{servers.length}</span>
                <span className="text-[11px] text-emerald-400 block mt-1">100% operational</span>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Global Nodes</span>
                <span className="text-3xl font-extrabold text-purpleAccent">{nodes.length}</span>
                <span className="text-[11px] text-textSec block mt-1">1 TB RAM Pool</span>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Monthly Revenue</span>
                <span className="text-3xl font-extrabold text-emerald-400">$18,420</span>
                <span className="text-[11px] text-emerald-400 block mt-1">+8.4% MRR growth</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white pt-4">Executive Staff Roster</h3>
            <div className="clean-card rounded-2xl p-6">
              <div className="space-y-3">
                {users.filter(u => u.role !== 'GENERAL').map((u) => (
                  <div key={u.id} className="flex items-center justify-between bg-sectionBg p-3.5 rounded-xl border border-borderColor text-xs">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <span className="font-bold text-white block">{u.name}</span>
                        <span className="text-textSec">{u.email}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 font-mono font-bold uppercase">{u.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'overview' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white capitalize">{activeTab.replace('_', ' ')} Management</h1>
            <p className="text-textSec text-sm">Chairman administrative view for {activeTab}.</p>

            <div className="clean-card rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-white">Records & Configurations</span>
                <button onClick={() => alert('New record action triggered')} className="btn-primary px-3 py-1.5 rounded-lg text-xs flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add New
                </button>
              </div>
              <div className="bg-sectionBg p-6 rounded-xl border border-borderColor text-center text-textSec text-sm">
                Managing {activeTab} across global FalconNode regions. All systems operating within secure parameters.
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
