import React, { useState } from 'react';
import { User, SupportTicket, ServerInstance } from '../types';
import { UserCheck, HelpCircle, Users, MessageSquare, Server } from 'lucide-react';

interface StaffDashboardProps {
  user: User;
  tickets: SupportTicket[];
  servers: ServerInstance[];
}

export const StaffDashboard: React.FC<StaffDashboardProps> = ({ user, tickets, servers }) => {
  const [activeTab, setActiveTab] = useState<'tickets' | 'customers' | 'messages' | 'servers'>('tickets');

  const navItems = [
    { id: 'tickets', label: 'Support Tickets', icon: HelpCircle },
    { id: 'customers', label: 'Assigned Customers', icon: Users },
    { id: 'messages', label: 'Customer Messages', icon: MessageSquare },
    { id: 'servers', label: 'Server Status', icon: Server },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-41px)] bg-darkBg text-textMain">
      <aside className="w-full lg:w-64 bg-sectionBg border-r border-borderColor p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-bold block">Support Team</span>
            <h2 className="text-base font-bold text-white">STAFF DASHBOARD</h2>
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
                    isActive ? 'bg-emerald-600 text-white shadow-sm' : 'text-textSec hover:text-white hover:bg-cardBg'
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
        <h1 className="text-2xl font-bold text-white capitalize">Support & Tickets</h1>
        <p className="text-textSec text-sm">Review and resolve customer support tickets and assist community members.</p>

        <div className="clean-card rounded-2xl p-6 space-y-4">
          {tickets.map(t => (
            <div key={t.id} className="flex justify-between items-center bg-sectionBg p-4 rounded-xl border border-borderColor text-xs">
              <div>
                <span className="font-bold text-white text-sm block mb-1">{t.subject}</span>
                <span className="text-textSec">User: {t.userName} • Category: {t.category} • Priority: {t.priority}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 font-mono uppercase">{t.status}</span>
                <button onClick={() => alert('Opening ticket chat...')} className="btn-primary px-3 py-1.5 rounded-lg">Reply</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
