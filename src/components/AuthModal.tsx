import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Zap } from 'lucide-react';
import { User, UserRole } from '../types';
import { FalconLogo } from './FalconLogo';

interface AuthModalProps {
  initialMode: 'login' | 'register';
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ initialMode, onClose, onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('GENERAL');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: 'usr-' + Date.now(),
      name: name || (mode === 'login' ? 'Sunita Singh' : 'New Customer'),
      email: email || 'sunitasingh785687@gmail.com',
      role: selectedRole,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0]
    };
    onLoginSuccess(newUser);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="clean-card rounded-2xl p-6 sm:p-8 max-w-md w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-textSec hover:text-white p-1.5 rounded-lg bg-sectionBg">
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <FalconLogo size={40} />
          <div>
            <h3 className="text-[18px] font-bold text-white">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
            <p className="text-[12px] text-textSec">FalconNode Control Center Authentication</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="grid grid-cols-2 gap-2 bg-sectionBg p-1 rounded-xl mb-6 border border-borderColor text-[13px]">
          <button
            onClick={() => setMode('login')}
            className={`py-2 rounded-lg font-medium transition-colors ${mode === 'login' ? 'bg-primaryBlue text-white' : 'text-textSec hover:text-white'}`}
          >
            Login
          </button>
          <button
            onClick={() => setMode('register')}
            className={`py-2 rounded-lg font-medium transition-colors ${mode === 'register' ? 'bg-primaryBlue text-white' : 'text-textSec hover:text-white'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
          {mode === 'register' && (
            <div>
              <label className="block text-textSec mb-1.5 font-medium">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-2.5 w-4 h-4 text-textSec" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sunita Singh"
                  className="w-full bg-sectionBg border border-borderColor rounded-xl pl-9 pr-3 py-2 text-white placeholder-textSec/50 focus:border-primaryBlue outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-textSec mb-1.5 font-medium">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-textSec" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sunitasingh785687@gmail.com"
                className="w-full bg-sectionBg border border-borderColor rounded-xl pl-9 pr-3 py-2 text-white placeholder-textSec/50 focus:border-primaryBlue outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-textSec mb-1.5 font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-textSec" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-sectionBg border border-borderColor rounded-xl pl-9 pr-3 py-2 text-white placeholder-textSec/50 focus:border-primaryBlue outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-textSec mb-1.5 font-medium">Select Initial Role (Demo Helper)</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              className="w-full bg-sectionBg border border-borderColor rounded-xl px-3 py-2 text-white focus:border-primaryBlue outline-none"
            >
              <option value="GENERAL">General Customer</option>
              <option value="STAFF">Support Staff</option>
              <option value="MANAGER">Manager</option>
              <option value="DEVELOPER">Developer</option>
              <option value="CEO">Chief Executive Officer (CEO)</option>
              <option value="CHAIRMAN">Chairman</option>
            </select>
          </div>

          <button type="submit" className="w-full py-2.5 rounded-xl btn-primary font-semibold mt-2">
            {mode === 'login' ? 'Sign In to Dashboard' : 'Create FalconNode Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
