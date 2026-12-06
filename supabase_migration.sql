-- FalconNode Secure RBAC & Supabase PostgreSQL Migration
-- Company Email: falconnodee@gmail.com (Initial Chairman)

-- 1. Create Users Profile Table linked to Supabase Auth
create table if not exists public.users (
    id uuid references auth.users(id) on delete cascade primary key,
    email text not null unique,
    name text,
    role text not null default 'GENERAL' check (role in ('CHAIRMAN', 'CEO', 'MANAGER', 'DEVELOPER', 'STAFF', 'GENERAL')),
    status text not null default 'active' check (status in ('active', 'suspended')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create Audit Logs Table for Role Changes & Admin Actions
create table if not exists public.audit_logs (
    id serial primary key,
    actor_id uuid references public.users(id),
    actor_email text not null,
    action text not null,
    target_user_id uuid references public.users(id),
    old_role text,
    new_role text,
    ip_address text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.audit_logs enable row level security;

-- 4. Automatic Chairman Bootstrap Function & Trigger
create or.replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
    insert into public.users (id, email, name, role)
    values (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
        case 
            when lower(new.email) = 'falconnodee@gmail.com' then 'CHAIRMAN'
            else coalesce(new.raw_user_meta_data->>'role', 'GENERAL')
        end
    )
    on conflict (id) do update
    set email = excluded.email,
        role = case 
            when lower(excluded.email) = 'falconnodee@gmail.com' then 'CHAIRMAN'
            else public.users.role -- preserve existing role unless chairman
        end;
    return new;
end;
$$;

-- Trigger on auth.users sign up
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();

-- 5. RLS Policies for Users Table
create policy "Users can view their own profile"
    on public.users for select
    using (auth.uid() = id or exists (
        select 1 from public.users where id = auth.uid() and role in ('CHAIRMAN', 'CEO', 'MANAGER', 'STAFF')
    ));

create policy "Users can update their own profile"
    on public.users for update
    using (auth.uid() = id);

create policy "Chairman and CEO can update user roles"
    on public.users for update
    using (
        exists (
            select 1 from public.users 
            where id = auth.uid() 
            and role in ('CHAIRMAN', 'CEO')
        )
    );

-- 6. Audit Logs RLS Policies
create policy "Only Chairman and CEO can view audit logs"
    on public.audit_logs for select
    using (
        exists (
            select 1 from public.users 
            where id = auth.uid() 
            and role in ('CHAIRMAN', 'CEO')
        )
    );

create policy "System can insert audit logs"
    on public.audit_logs for insert
    with check (true);
