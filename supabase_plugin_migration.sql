-- FalconNode Plugin Marketplace Database Migration
-- Powered by Official Modrinth API integration

-- 1. PLUGIN_PROJECTS TABLE
create table if not exists public.plugin_projects (
    id uuid primary key default uuid_generate_v4(),
    modrinth_project_id text unique not null,
    title text not null,
    description text,
    author text,
    icon_url text,
    downloads integer default 0,
    categories text[],
    loaders text[],
    license text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. PLUGIN_VERSIONS TABLE
create table if not exists public.plugin_versions (
    id uuid primary key default uuid_generate_v4(),
    project_id uuid references public.plugin_projects(id) on delete cascade,
    modrinth_version_id text unique not null,
    version_number text not null,
    game_versions text[],
    loaders text[],
    download_url text not null,
    file_hash_sha512 text,
    file_size bigint,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. INSTALLED_PLUGINS TABLE
create table if not exists public.installed_plugins (
    id uuid primary key default uuid_generate_v4(),
    server_id uuid references public.servers(id) on delete cascade not null,
    project_id uuid references public.plugin_projects(id) on delete cascade not null,
    version_id uuid references public.plugin_versions(id) on delete set null,
    installed_version text not null,
    status text not null default 'active' check (status in ('active', 'update_available', 'disabled')),
    installed_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. PLUGIN_INSTALL_JOBS TABLE
create table if not exists public.plugin_install_jobs (
    id uuid primary key default uuid_generate_v4(),
    server_id uuid references public.servers(id) on delete cascade not null,
    project_id uuid references public.plugin_projects(id) on delete cascade not null,
    version_id uuid references public.plugin_versions(id) on delete set null,
    status text not null default 'pending' check (status in ('pending', 'backup_created', 'downloading', 'verifying', 'installed', 'failed')),
    error_message text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. PLUGIN_DEPENDENCIES TABLE
create table if not exists public.plugin_dependencies (
    id uuid primary key default uuid_generate_v4(),
    version_id uuid references public.plugin_versions(id) on delete cascade not null,
    dependency_project_id text not null,
    dependency_type text not null check (dependency_type in ('required', 'optional', 'incompatible'))
);

-- 6. PLUGIN_AUDIT_LOGS TABLE
create table if not exists public.plugin_audit_logs (
    id uuid primary key default uuid_generate_v4(),
    actor_id uuid references public.profiles(id) on delete set null,
    server_id uuid references public.servers(id) on delete cascade,
    action text not null,
    details text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. BLOCKED_PLUGINS TABLE
create table if not exists public.blocked_plugins (
    id uuid primary key default uuid_generate_v4(),
    modrinth_project_id text unique not null,
    reason text not null,
    blocked_by uuid references public.profiles(id) on delete set null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES
alter table public.plugin_projects enable row level security;
alter table public.plugin_versions enable row level security;
alter table public.installed_plugins enable row level security;
alter table public.plugin_install_jobs enable row level security;
alter table public.plugin_audit_logs enable row level security;
alter table public.blocked_plugins enable row level security;

create policy "Anyone can read plugin projects" on public.plugin_projects for select using (true);
create policy "Anyone can read plugin versions" on public.plugin_versions for select using (true);
create policy "Customers can access own installed plugins" on public.installed_plugins for select using (
    exists (select 1 from public.servers s where s.id = server_id and (s.owner_id = auth.uid() or exists (select 1 from public.profiles p join public.roles r on p.role_id = r.id where p.id = auth.uid() and r.name in ('CHAIRMAN', 'CEO', 'MANAGER', 'STAFF'))))
);
create policy "Customers can access own install jobs" on public.plugin_install_jobs for select using (
    exists (select 1 from public.servers s where s.id = server_id and (s.owner_id = auth.uid() or exists (select 1 from public.profiles p join public.roles r on p.role_id = r.id where p.id = auth.uid() and r.name in ('CHAIRMAN', 'CEO', 'MANAGER', 'STAFF'))))
);
