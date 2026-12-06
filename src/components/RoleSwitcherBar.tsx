import React from 'react';
import { UserRole, User } from '../types';
import { Shield, Crown, UserCheck, Code, Users, Globe, LogIn } from 'lucide-react';

interface RoleSwitcherBarProps {
  currentRole: UserRole | 'PUBLIC';
  onSelectRole: (role: UserRole | 'PUBLIC') => void;
  currentUser: User;
}

export const RoleSwitcherBar: React.FC<RoleSwitcherBarProps> = ({ currentRole, onSelectRole, currentUser }) => {
  const roles: { role: UserRole | 'PUBLIC'; label: string; icon: any; color: string }[] = [
    { role: 'PUBLIC', label: 'Public Site', icon: Globe, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
    { role: 'GENERAL', label: 'Customer', icon: Users, color: 'text-primaryBlue border-primaryBlue/30 bg-primaryBlue/10' },
    { role: 'STAFF', label: 'Staff', icon: UserCheck, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    { role: 'MANAGER', label: 'Manager', icon: Users, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    { role: 'DEVELOPER', label: 'Developer', icon: Code, color: 'text-purpleAccent border-purpleAccent/30 bg-purpleAccent/10' },
    { role: 'CEO', label: 'CEO', icon: Crown, color: 'text-pink-400 border-pink-500/30 bg-pink-500/10' },
    { role: 'CHAIRMAN', label: 'Chairman', icon: Shield, color: 'text-red-400 border-red-500/30 bg-red-500/10' },
  ];

  return (
    <div className="bg-[#050810] border-b border-[#26344B] px-4 py-2 sticky top-0 z-[100] text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto py-1">
          <span className="text-textSec font-semibold tracking-wider uppercase text-[10px] hidden md:inline">FalconNode Control Center:</span>
          {roles.map((r) => {
            const Icon = r.icon;
            const isActive = currentRole === r.role;
            return (
              <button
                key={r.role}
                onClick={() => onSelectRole(r.role)}
                className={`px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-all whitespace-nowrap border ${
                  isActive
                    ? 'bg-primaryBlue text-white border-primaryBlue shadow-sm'
                    : 'bg-[#111C30] text-textSec border-[#26344B] hover:text-white hover:border-primaryBlue/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-textSec text-[11px]">
          <div className="flex items-center gap-2 bg-[#111C30] px-3 py-1 rounded-lg border border-[#26344B]">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-5 h-5 rounded-full object-cover" />
            <span className="text-white font-medium">{currentUser.name}</span>
            <span className="text-[10px] bg-primaryBlue/20 text-primaryBlue px-1.5 py-0.5 rounded font-mono">{currentUser.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
