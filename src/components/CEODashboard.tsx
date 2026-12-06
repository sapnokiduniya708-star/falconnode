import React, { useState } from 'react';
import { User, ServerInstance, SupportTicket } from '../types';
import { Crown, Users, Server, DollarSign, HelpCircle, FileText, TrendingUp } from 'lucide-react';

interface CEODashboardProps {
  user: User;
  users: User[];
  servers: ServerInstance[];
  tickets: SupportTicket[];
}

export const CEODashboard: React.FC<CEODashboardProps> = ({ user, users, servers, tickets }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'staff' | 'customers' | 'orders' | 'servers' | 'support' | 'reports'>('overview');

  const navItems = [
    { id: 'overview', label: 'Company Overview', icon: Crown },
    { id: 'staff', label: 'Staff Roster', icon: Users },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'orders', label: 'Orders', icon: DollarSign },
    { id: 'servers', label: 'Servers', icon: Server },
    { id: 'support', label: 'Support Metrics', icon: HelpCircle },
    { id: 'reports', label: 'Financial Reports', icon: FileText },
  ];

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-41px)] bg-darkBg text-textMain">
      <aside className="w-full lg:w-64 bg-sectionBg border-r border-borderColor p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="px-3 py-2 bg-pink-500/10 border border-pink-500/20 rounded-xl">
            <span className="text-[11px] uppercase tracking-wider text-pink-400 font-bold block">Executive Office</span>
            <h2 className="text-base font-bold text-white">CEO DASHBOARD</h2>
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
                    isActive ? 'bg-pink-600 text-white shadow-sm' : 'text-textSec hover:text-white hover:bg-cardBg'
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
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white">FalconNode Executive Summary</h1>
              <p className="text-textSec text-sm">Company health, revenue metrics, and high-level growth indicators.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Monthly Recurring Revenue</span>
                <span className="text-3xl font-extrabold text-white">$18,420</span>
                <span className="text-[11px] text-emerald-400 block mt-1"><TrendingUp className="w-3 h-3 inline mr-1" /> +14.2% vs last month</span>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Total Active Servers</span>
                <span className="text-3xl font-extrabold text-primaryBlue">{servers.length}</span>
                <span className="text-[11px] text-textSec block mt-1">Across 5 global data centers</span>
              </div>
              <div className="clean-card rounded-2xl p-5">
                <span className="text-xs text-textSec uppercase tracking-wider block mb-1">Customer Satisfaction</span>
                <span className="text-3xl font-extrabold text-purpleAccent">99.4%</span>
                <span className="text-[11px] text-textSec block mt-1">Based on support tickets</span>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'overview' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white capitalize">{activeTab}</h1>
            <p className="text-textSec text-sm">CEO view for {activeTab}.</p>
            <div className="clean-card rounded-2xl p-6 text-textSec text-sm">
              Detailed {activeTab} analytics and management tools for corporate leadership.
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
