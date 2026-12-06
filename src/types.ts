export type UserRole = 'CHAIRMAN' | 'CEO' | 'MANAGER' | 'DEVELOPER' | 'STAFF' | 'GENERAL';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  status: 'active' | 'suspended';
  joinedDate: string;
}

export interface ServerInstance {
  id: string;
  name: string;
  game: string;
  node: string;
  ip: string;
  port: number;
  status: 'online' | 'offline' | 'installing' | 'suspended';
  ram: string;
  cpuUsage: number;
  ramUsage: number;
  diskUsage: number;
  playersCount: number;
  maxPlayers: number;
  ownerId: string;
  ownerName: string;
  expireDate: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'waiting_user' | 'resolved';
  userId: string;
  userName: string;
  assignedStaffId?: string;
  assignedStaffName?: string;
  createdAt: string;
  lastUpdated: string;
}

export interface HostingPlan {
  id: string;
  name: string;
  category: 'Starter' | 'Premium';
  ram: string;
  priceMonthly: number;
  popular?: boolean;
}

export interface NodeStatus {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'degraded' | 'maintenance';
  cpuLoad: number;
  ramLoad: number;
  activeServers: number;
}

export interface Invoice {
  id: string;
  planName: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'failed';
}
