import React, { useState } from 'react';
import { UserRole, User, ServerInstance, SupportTicket, Invoice, NodeStatus } from './types';
import { INITIAL_USERS, INITIAL_SERVERS, INITIAL_TICKETS, INITIAL_NODES, INITIAL_INVOICES } from './mockData';
import { RoleSwitcherBar } from './components/RoleSwitcherBar';
import { PublicWebsite } from './components/PublicWebsite';
import { AuthModal } from './components/AuthModal';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ChairmanDashboard } from './components/ChairmanDashboard';
import { CEODashboard } from './components/CEODashboard';
import { ManagerDashboard } from './components/ManagerDashboard';
import { DeveloperDashboard } from './components/DeveloperDashboard';
import { StaffDashboard } from './components/StaffDashboard';
import { X, Zap, Mail, MessageSquare } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[5]); // default Sunita Singh (General)
  const [currentRole, setCurrentRole] = useState<UserRole | 'PUBLIC'>('PUBLIC');
  
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [servers, setServers] = useState<ServerInstance[]>(INITIAL_SERVERS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [nodes] = useState<NodeStatus[]>(INITIAL_NODES);
  const [invoices] = useState<Invoice[]>(INITIAL_INVOICES);

  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);
  const [orderModalData, setOrderModalData] = useState<{ planName: string; price: string } | null>(null);

  const handleSelectRole = (role: UserRole | 'PUBLIC') => {
    setCurrentRole(role);
    if (role !== 'PUBLIC') {
      const matched = users.find(u => u.role === role) || { ...currentUser, role };
      setCurrentUser(matched);
    }
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setCurrentRole(user.role);
    setAuthModalMode(null);
  };

  const handleAddTicket = (ticket: SupportTicket) => {
    setTickets([ticket, ...tickets]);
  };

  const handleAddServer = (server: ServerInstance) => {
    setServers([server, ...servers]);
  };

  return (
    <div className="min-h-screen bg-darkBg text-textMain flex flex-col font-sans">
      {/* Role Switcher Navigation Bar */}
      <RoleSwitcherBar
        currentRole={currentRole}
        onSelectRole={handleSelectRole}
        currentUser={currentUser}
      />

      {/* Main View Switcher */}
      <div className="flex-1">
        {currentRole === 'PUBLIC' && (
          <PublicWebsite
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onOpenOrder={(planName, price) => setOrderModalData({ planName, price })}
          />
        )}

        {currentRole === 'GENERAL' && (
          <CustomerDashboard
            user={currentUser}
            servers={servers}
            tickets={tickets}
            invoices={invoices}
            onAddTicket={handleAddTicket}
            onAddServer={handleAddServer}
          />
        )}

        {currentRole === 'STAFF' && (
          <StaffDashboard
            user={currentUser}
            tickets={tickets}
            servers={servers}
          />
        )}

        {currentRole === 'MANAGER' && (
          <ManagerDashboard
            user={currentUser}
            users={users}
            servers={servers}
            tickets={tickets}
          />
        )}

        {currentRole === 'DEVELOPER' && (
          <DeveloperDashboard
            user={currentUser}
            nodes={nodes}
          />
        )}

        {currentRole === 'CEO' && (
          <CEODashboard
            user={currentUser}
            users={users}
            servers={servers}
            tickets={tickets}
          />
        )}

        {currentRole === 'CHAIRMAN' && (
          <ChairmanDashboard
            user={currentUser}
            users={users}
            servers={servers}
            tickets={tickets}
            nodes={nodes}
          />
        )}
      </div>

      {/* Auth Modal */}
      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Order Modal */}
      {orderModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="clean-card rounded-2xl p-6 sm:p-8 max-w-md w-full relative">
            <button onClick={() => setOrderModalData(null)} className="absolute top-4 right-4 text-textSec hover:text-white p-1.5 rounded-lg bg-sectionBg">
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primaryBlue/10 border border-primaryBlue/20 flex items-center justify-center text-primaryBlue">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-white">Order Server Plan</h3>
                <p className="text-[12px] text-textSec">Instant setup via Discord & Support</p>
              </div>
            </div>

            <div className="bg-sectionBg p-3.5 rounded-xl border border-borderColor mb-5 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-textSec">Selected Plan:</span>
                <span className="font-bold text-white">{orderModalData.planName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSec">Monthly Price:</span>
                <span className="font-bold text-primaryBlue">{orderModalData.price}</span>
              </div>
            </div>

            <p className="text-[12px] text-textSec mb-5 leading-relaxed">
              To complete your order, join our official Discord server or contact us via email with your selected plan details.
            </p>

            <div className="flex flex-col gap-2.5 text-xs">
              <a
                href="https://discord.gg/WDc5a6cTPM"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#5865F2] hover:bg-[#4752c4] text-white font-bold text-center transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Join Discord to Order
              </a>
              <a
                href={`mailto:falconnodee@gmail.com?subject=Server%20Order%20Inquiry:%20${encodeURIComponent(orderModalData.planName)}`}
                className="w-full py-3 rounded-xl btn-secondary text-center font-semibold flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                Contact via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
