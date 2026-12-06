-- FalconNode Complete Enterprise Game Hosting Database Schema & RLS Policies
-- Company Email: falconnodee@gmail.com (Initial Chairman)

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. ROLES TABLE
create table if not exists public.roles (
    id uuid primary key default uuid_generate_v4(),
    name text unique not null,
    description text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed default roles
insert into public.roles (name, description) values
('CHAIRMAN', 'Complete company authority and governance'),
('CEO', 'Company operations and strategic management'),
('MANAGER', 'Assigned staff and customer support oversight'),
('DEVELOPER', 'Technical infrastructure and node development'),
('STAFF', 'Customer support and ticket resolution'),
('GENERAL', 'Standard customer account')
on conflict (name) do nothing;

-- 2. PERMISSIONS TABLE
create table if not exists public.permissions (
    id uuid primary key default uuid_generate_v4(),
    name text unique not null,
    description text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed permissions
insert into public.permissions (name, description) values
('servers.create', 'Deploy new game servers'),
('servers.manage', 'Control server power and files'),
('servers.delete', 'Delete server instances'),
('users.manage', 'Manage user accounts and roles'),
('nodes.manage', 'Manage game nodes and infrastructure'),
('billing.manage', 'View and manage invoices and payments'),
('tickets.manage', 'Handle support tickets')
on conflict (name) do nothing;

-- 3. ROLE_PERMISSIONS TABLE
create table if not exists public.role_permissions (
    role_id uuid references public.roles(id) on delete cascade,
    permission_id uuid references public.permissions(id) on delete cascade,
    primary key (role_id, permission_id)
);

-- 4. PROFILES TABLE
create table if not exists public.profiles (
    id uuid references auth.users(id) on delete cascade primary key,
    email text unique not null,
    full_name text,
    role_id uuid references public.roles(id) default (select id from public.roles where name = 'GENERAL'),
    status text not null default 'active' check (status in ('active', 'suspended')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. HOSTING_PLANS TABLE
create table if not exists public.hosting_plans (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    category text not null check (category in ('Starter', 'Premium')),
    ram text not null,
    price_monthly numeric(10,2) not null,
    is_active boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. GAME_NODES TABLE
create table if not exists public.game_nodes (
    id uuid primary key default uuid_generate_v4(),
    name text unique not null,
    location text not null,
    ip_address text not null,
    status text not null default 'online' check (status in ('online', 'degraded', 'maintenance')),
    cpu_load integer default 0,
    ram_load integer default 0,
    max_ram_gb integer default 256,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. SERVERS TABLE
create table if not exists public.servers (
    id uuid primary key default uuid_generate_v4(),
    owner_id uuid references public.profiles(id) on delete cascade not null,
    node_id uuid references public.game_nodes(id) on delete set null,
    plan_id uuid references public.hosting_plans(id) on delete set null,
    name text not null,
    game text not null,
    ip text not null,
    port integer not null,
    status text not null default 'offline' check (status in ('online', 'offline', 'installing', 'suspended')),
    ram text not null,
    cpu_usage numeric(5,2) default 0.00,
    ram_usage numeric(5,2) default 0.00,
    disk_usage numeric(5,2) default 0.00,
    players_count integer default 0,
    max_players integer default 50,
    expire_date timestamp with time zone not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. SERVER_ALLOCATIONS TABLE
create table if not exists public.server_allocations (
    id uuid primary key default uuid_generate_v4(),
    server_id uuid references public.servers(id) on delete cascade not null,
    node_id uuid references public.game_nodes(id) on delete cascade not null,
    ip_address text not null,
    port integer not null,
    is_primary boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. GAME_TEMPLATES TABLE
create table if not exists public.game_templates (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    game_key text unique not null,
    docker_image text not null,
    startup_command text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. SERVER_ACTIVITY TABLE
create table if not exists public.server_activity (
    id uuid primary key default uuid_generate_v4(),
    server_id uuid references public.servers(id) on delete cascade not null,
    actor_id uuid references public.profiles(id) on delete set null,
    action text not null,
    details text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. PLAYERS TABLE
create table if not exists public.players (
    id uuid primary key default uuid_generate_v4(),
    server_id uuid references public.servers(id) on delete cascade not null,
    username text not null,
    uuid text not null,
    banned boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. PLAYER_SESSIONS TABLE
create table if not exists public.player_sessions (
    id uuid primary key default uuid_generate_v4(),
    player_id uuid references public.players(id) on delete cascade not null,
    server_id uuid references public.servers(id) on delete cascade not null,
    connected_at timestamp with time zone default timezone('utc'::text, now()) not null,
    disconnected_at timestamp with time zone
);

-- 13. ORDERS TABLE
create table if not exists public.orders (
    id uuid primary key default uuid_generate_v4(),
    customer_id uuid references public.profiles(id) on delete cascade not null,
    plan_id uuid references public.hosting_plans(id) on delete set null,
    total_amount numeric(10,2) not null,
    status text not null default 'pending' check (status in ('pending', 'completed', 'cancelled')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 14. PAYMENTS TABLE (Never store card details)
create table if not exists public.payments (
    id uuid primary key default uuid_generate_v4(),
    order_id uuid references public.orders(id) on delete cascade not null,
    customer_id uuid references public.profiles(id) on delete cascade not null,
    amount numeric(10,2) not null,
    payment_gateway text not null default 'stripe',
    gateway_transaction_id text,
    status text not null default 'pending' check (status in ('pending', 'succeeded', 'failed', 'refunded')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 15. INVOICES TABLE
create table if not exists public.invoices (
    id uuid primary key default uuid_generate_v4(),
    customer_id uuid references public.profiles(id) on delete cascade not null,
    order_id uuid references public.orders(id) on delete set null,
    amount numeric(10,2) not null,
    status text not null default 'unpaid' check (status in ('paid', 'unpaid', 'void')),
    due_date timestamp with time zone not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 16. SUPPORT_TICKETS TABLE
create table if not exists public.support_tickets (
    id uuid primary key default uuid_generate_v4(),
    customer_id uuid references public.profiles(id) on delete cascade not null,
    assigned_staff_id uuid references public.profiles(id) on delete set null,
    subject text not null,
    category text not null,
    priority text not null default 'medium' check (priority in ('low', 'medium', 'high', 'urgent')),
    status text not null default 'open' check (status in ('open', 'in_progress', 'waiting_user', 'resolved')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 17. TICKET_MESSAGES TABLE
create table if not exists public.ticket_messages (
    id uuid primary key default uuid_generate_v4(),
    ticket_id uuid references public.support_tickets(id) on delete cascade not null,
    sender_id uuid references public.profiles(id) on delete cascade not null,
    message text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 18. BACKUPS TABLE
create table if not exists public.backups (
    id uuid primary key default uuid_generate_v4(),
    server_id uuid references public.servers(id) on delete cascade not null,
    name text not null,
    size_bytes bigint default 0,
    file_path text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 19. STAFF_ASSIGNMENTS TABLE
create table if not exists public.staff_assignments (
    id uuid primary key default uuid_generate_v4(),
    staff_id uuid references public.profiles(id) on delete cascade not null,
    assigned_customer_id uuid references public.profiles(id) on delete cascade not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 20. ANNOUNCEMENTS TABLE
create table if not exists public.announcements (
    id uuid primary key default uuid_generate_v4(),
    author_id uuid references public.profiles(id) on delete set null,
    title text not null,
    content text not null,
    is_published boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 21. AUDIT_LOGS TABLE
create table if not exists public.audit_logs (
    id uuid primary key default uuid_generate_v4(),
    actor_id uuid references public.profiles(id) on delete set null,
    action text not null,
    target_resource text,
    details text,
    ip_address text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- INDEXES FOR PERFORMANCE
create index if not exists idx_servers_owner on public.servers(owner_id);
create index if not exists idx_tickets_customer on public.support_tickets(customer_id);
create index if not exists idx_audit_logs_actor on public.audit_logs(actor_id);
create index if not exists idx_payments_customer on public.payments(customer_id);

-- AUTOMATIC CHAIRMAN BOOTSTRAP TRIGGER
create or replace function public.handle_new_user_profile()
trigger
language plpgsql
security definer set search_path = public
as $$
begin
    insert into public.profiles (id, email, full_name, role_id)
    values (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        case 
            when lower(new.email) = 'falconnodee@gmail.com' then (select id from public.roles where name = 'CHAIRMAN')
            else (select id from public.roles where name = 'GENERAL')
        end
    )
    on conflict (id) do update
    set email = excluded.email,
        role_id = case 
            when lower(excluded.email) = 'falconnodee@gmail.com' then (select id from public.roles where name = 'CHAIRMAN')
            else public.profiles.role_id
        end;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
    after insert on auth.users
    for each row execute procedure public.handle_new_user_profile();

-- ROW LEVEL SECURITY (RLS) POLICIES
alter table public.profiles enable row level security;
alter table public.servers enable row level security;
alter table public.support_tickets enable row level security;
alter table public.invoices enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id or exists (select 1 from public.profiles p join public.roles r on p.role_id = r.id where p.id = auth.uid() and r.name in ('CHAIRMAN', 'CEO', 'MANAGER', 'STAFF')));
create policy "Customers can access own servers" on public.servers for select using (owner_id = auth.uid() or exists (select 1 from public.profiles p join public.roles r on p.role_id = r.id where p.id = auth.uid() and r.name in ('CHAIRMAN', 'CEO', 'MANAGER', 'DEVELOPER', 'STAFF')));
create policy "Customers can access own tickets" on public.support_tickets for select using (customer_id = auth.uid() or exists (select 1 from public.profiles p join public.roles r on p.role_id = r.id where p.id = auth.uid() and r.name in ('CHAIRMAN', 'CEO', 'MANAGER', 'STAFF')));
create policy "Customers can access own invoices" on public.invoices for select using (customer_id = auth.uid() or exists (select 1 from public.profiles p join public.roles r on p.role_id = r.id where p.id = auth.uid() and r.name in ('CHAIRMAN', 'CEO', 'MANAGER')));
