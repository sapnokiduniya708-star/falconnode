import React, { useState } from 'react';
import { User, ServerInstance, SupportTicket } from '../types';
import { Users, HelpCircle, Server, Activity, UserCheck } from 'lucide-react';

interface ManagerDashboardProps {
  user: User;
  users: User[];
  servers: ServerInstance[];
  tickets: SupportTicket[];
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({ user, users, servers, tickets }) => {
  const [activeTab, setActiveTab] = useState<'staff' | 'customers' | 'tickets' | 'servers' | 'activity'>('staff');

  const navItems = [
    { id: 'staff', label: 'Assigned Staff', icon: UserCheck },
    { id: 'customers', label: 'Customer Management', icon: Users },
    { id: 'tickets', label: 'Support Tickets', icon: HelpCircle },
    { id: 'servers', label: 'Server Overview', icon: Server },
    { id: 'activity', label: 'Team Activity', icon: Activity },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-41px)] bg-darkBg text-textMain">
      <aside className="w-full lg:w-64 bg-sectionBg border-r border-borderColor p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-3 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold block">Operations</span>
            <h2 className="text-base font-bold text-white">MANAGER DASHBOARD</h2>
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
                    isActive ? 'bg-amber-600 text-white shadow-sm' : 'text-textSec hover:text-white hover:bg-cardBg'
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
        <p className="text-textSec text-sm">Managerial oversight for team operations and customer success.</p>

        <div className="clean-card rounded-2xl p-6 text-textSec text-sm">
          Displaying team activity, support queues, and staff assignments for {activeTab}.
        </div>
      </main>
    </div>
  );
};
