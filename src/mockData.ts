import { User, ServerInstance, SupportTicket, HostingPlan, NodeStatus, Invoice } from './types';

export const INITIAL_USERS: User[] = [
  { id: 'u-1', name: 'Alexander Vance', email: 'chairman@falconnode.com', role: 'CHAIRMAN', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', status: 'active', joinedDate: '2024-01-10' },
  { id: 'u-2', name: 'Victoria Sterling', email: 'ceo@falconnode.com', role: 'CEO', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', status: 'active', joinedDate: '2024-02-15' },
  { id: 'u-3', name: 'Marcus Brody', email: 'manager@falconnode.com', role: 'MANAGER', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', status: 'active', joinedDate: '2024-03-01' },
  { id: 'u-4', name: 'Evelyn Thorne', email: 'dev@falconnode.com', role: 'DEVELOPER', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', status: 'active', joinedDate: '2024-03-10' },
  { id: 'u-5', name: 'Liam O’Connor', email: 'staff@falconnode.com', role: 'STAFF', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150', status: 'active', joinedDate: '2024-04-05' },
  { id: 'u-6', name: 'Sunita Singh', email: 'sunitasingh785687@gmail.com', role: 'GENERAL', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150', status: 'active', joinedDate: '2026-01-12' },
];

export const INITIAL_SERVERS: ServerInstance[] = [
  {
    id: 'srv-101',
    name: 'Survival SMP Network',
    game: 'Minecraft (Paper 1.20.4)',
    node: 'Node-US-East-01',
    ip: '198.51.100.42',
    port: 25565,
    status: 'online',
    ram: '8 GB RAM',
    cpuUsage: 34,
    ramUsage: 4.8,
    diskUsage: 22.4,
    playersCount: 14,
    maxPlayers: 50,
    ownerId: 'u-6',
    ownerName: 'Sunita Singh',
    expireDate: '2026-12-30'
  },
  {
    id: 'srv-102',
    name: 'Modded Vault Hunters',
    game: 'Minecraft (Forge)',
    node: 'Node-EU-Central-02',
    ip: '198.51.100.89',
    port: 25570,
    status: 'online',
    ram: '16 GB RAM',
    cpuUsage: 68,
    ramUsage: 12.1,
    diskUsage: 54.2,
    playersCount: 8,
    maxPlayers: 30,
    ownerId: 'u-6',
    ownerName: 'Sunita Singh',
    expireDate: '2027-01-15'
  },
  {
    id: 'srv-103',
    name: 'Rust Official Wipe Server',
    game: 'Rust',
    node: 'Node-US-West-01',
    ip: '198.51.100.12',
    port: 28015,
    status: 'online',
    ram: '32 GB RAM',
    cpuUsage: 75,
    ramUsage: 24.5,
    diskUsage: 88.0,
    playersCount: 85,
    maxPlayers: 150,
    ownerId: 'u-3',
    ownerName: 'Marcus Brody',
    expireDate: '2026-12-20'
  },
  {
    id: 'srv-104',
    name: 'Valheim Viking Realm',
    game: 'Valheim',
    node: 'Node-EU-West-01',
    ip: '198.51.100.204',
    port: 2456,
    status: 'offline',
    ram: '4 GB RAM',
    cpuUsage: 0,
    ramUsage: 0,
    diskUsage: 8.5,
    playersCount: 0,
    maxPlayers: 10,
    ownerId: 'u-6',
    ownerName: 'Sunita Singh',
    expireDate: '2026-12-12'
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-901',
    subject: 'Modpack installation assistance for Forge',
    category: 'Game Servers',
    priority: 'medium',
    status: 'in_progress',
    userId: 'u-6',
    userName: 'Sunita Singh',
    assignedStaffId: 'u-5',
    assignedStaffName: 'Liam O’Connor',
    createdAt: '2026-12-05 14:20',
    lastUpdated: '2026-12-05 16:45'
  },
  {
    id: 'tkt-902',
    subject: 'Billing inquiry regarding RAM upgrade prorating',
    category: 'Billing',
    priority: 'low',
    status: 'resolved',
    userId: 'u-6',
    userName: 'Sunita Singh',
    assignedStaffId: 'u-5',
    assignedStaffName: 'Liam O’Connor',
    createdAt: '2026-12-02 09:10',
    lastUpdated: '2026-12-02 11:30'
  },
  {
    id: 'tkt-903',
    subject: 'Node routing performance in EU Central',
    category: 'Infrastructure',
    priority: 'high',
    status: 'open',
    userId: 'u-3',
    userName: 'Marcus Brody',
    assignedStaffId: 'u-4',
    assignedStaffName: 'Evelyn Thorne',
    createdAt: '2026-12-06 01:15',
    lastUpdated: '2026-12-06 02:00'
  }
];

export const HOSTING_PLANS: HostingPlan[] = [
  { id: 'p-2', name: '2 GB RAM', category: 'Starter', ram: '2 GB RAM', priceMonthly: 2.99 },
  { id: 'p-4', name: '4 GB RAM', category: 'Starter', ram: '4 GB RAM', priceMonthly: 5.49 },
  { id: 'p-6', name: '6 GB RAM', category: 'Starter', ram: '6 GB RAM', priceMonthly: 7.49 },
  { id: 'p-8', name: '8 GB RAM', category: 'Starter', ram: '8 GB RAM', priceMonthly: 9.99 },
  { id: 'p-12', name: '12 GB RAM', category: 'Starter', ram: '12 GB RAM', priceMonthly: 14.99 },
  { id: 'p-16', name: '16 GB RAM', category: 'Starter', ram: '16 GB RAM', priceMonthly: 19.99 },
  { id: 'p-24', name: '24 GB RAM', category: 'Premium', ram: '24 GB RAM', priceMonthly: 27.99 },
  { id: 'p-32', name: '32 GB RAM', category: 'Premium', ram: '32 GB RAM', priceMonthly: 35.99, popular: true },
  { id: 'p-48', name: '48 GB RAM', category: 'Premium', ram: '48 GB RAM', priceMonthly: 49.99 },
  { id: 'p-64', name: '64 GB RAM', category: 'Premium', ram: '64 GB RAM', priceMonthly: 64.99 },
  { id: 'p-96', name: '96 GB RAM', category: 'Premium', ram: '96 GB RAM', priceMonthly: 94.99 },
  { id: 'p-128', name: '128 GB RAM', category: 'Premium', ram: '128 GB RAM', priceMonthly: 124.99 }
];

export const INITIAL_NODES: NodeStatus[] = [
  { id: 'node-1', name: 'Node-US-East-01', location: 'New York, US', status: 'online', cpuLoad: 42, ramLoad: 58, activeServers: 128 },
  { id: 'node-2', name: 'Node-US-West-01', location: 'San Jose, US', status: 'online', cpuLoad: 65, ramLoad: 72, activeServers: 164 },
  { id: 'node-3', name: 'Node-EU-Central-02', location: 'Frankfurt, DE', status: 'online', cpuLoad: 38, ramLoad: 51, activeServers: 110 },
  { id: 'node-4', name: 'Node-EU-West-01', location: 'London, UK', status: 'online', cpuLoad: 54, ramLoad: 68, activeServers: 145 },
  { id: 'node-5', name: 'Node-AP-East-01', location: 'Singapore, SG', status: 'degraded', cpuLoad: 88, ramLoad: 92, activeServers: 98 }
];

export const INITIAL_INVOICES: Invoice[] = [
  { id: 'inv-8821', planName: 'Survival SMP Network (8 GB RAM)', amount: 9.99, date: '2026-11-30', status: 'paid' },
  { id: 'inv-8820', planName: 'Modded Vault Hunters (16 GB RAM)', amount: 19.99, date: '2026-12-01', status: 'paid' },
  { id: 'inv-8819', planName: 'Valheim Viking Realm (4 GB RAM)', amount: 5.49, date: '2026-11-12', status: 'paid' }
];
