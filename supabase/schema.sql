create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid references auth.users(id) primary key,
  character_name text,
  age integer,
  height_cm integer,
  weight_kg numeric,
  activity_level text check (activity_level in ('sedentary','light','moderate','active','very_active')),
  level integer default 1,
  total_xp integer default 0,
  system_personality text,
  system_personality_description text,
  level_100_vision text,
  character_model_url text,
  character_model_path text,
  character_model_render_mode text default 'portrait' check (character_model_render_mode in ('portrait','scan','holo')),
  character_model_fit_mode text default 'contain' check (character_model_fit_mode in ('contain','cover')),
  character_model_anchor_mode text default 'center' check (character_model_anchor_mode in ('top','center','bottom')),
  progression_mode text default 'scaling' check (progression_mode in ('scaling','steady','accelerating')),
  onboarding_complete boolean default false,
  last_activity_at timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists stats (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  vitality integer default 1,
  physique integer default 1,
  discipline integer default 1,
  academics integer default 1,
  order_stat integer default 1,
  creativity integer default 1,
  focus integer default 1,
  updated_at timestamptz default now()
);

create table if not exists goals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  description text,
  category text,
  target_date timestamptz,
  is_level_100_goal boolean default false,
  status text default 'active' check (status in ('active','achieved','abandoned')),
  chain_type text check (chain_type in ('sequential','parallel','progressive_overload','mixed')),
  progress_percent integer default 0,
  created_at timestamptz default now()
);

create table if not exists goal_milestones (
  id uuid default gen_random_uuid() primary key,
  goal_id uuid references goals(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  title text,
  description text,
  milestone_order integer,
  status text default 'locked' check (status in ('locked','active','completed')),
  unlocked_at timestamptz,
  completed_at timestamptz
);

create table if not exists quests (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  description text,
  category text check (category in ('vitality','physique','discipline','academics','order','creativity','focus')),
  quest_type text check (quest_type in ('daily','weekly','one-time','penalty','school','custom','routine','chain')),
  difficulty text check (difficulty in ('easy','medium','hard','epic')),
  xp_reward integer,
  stat_reward jsonb,
  status text default 'active' check (status in ('active','completed','failed','expired','locked')),
  due_date timestamptz,
  source text,
  penalty_if_missed integer default 0,
  goal_id uuid references goals(id) on delete set null,
  chain_order integer,
  unlocks_quest_id uuid references quests(id) on delete set null,
  completed_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists stat_history (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  stat_name text,
  old_value integer,
  new_value integer,
  reason text,
  recorded_at timestamptz default now()
);

create table if not exists daily_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  log_date date not null,
  sleep_start timestamptz,
  sleep_end timestamptz,
  sleep_hours numeric,
  sleep_quality integer check (sleep_quality between 1 and 5),
  energy_level integer check (energy_level between 1 and 5),
  stress_level integer check (stress_level between 1 and 5),
  physical_state text check (physical_state in ('sick','sore','tired','normal','great')),
  notes text,
  kali_assessment text,
  created_at timestamptz default now(),
  unique(user_id, log_date)
);

create table if not exists routines (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  routine_type text check (routine_type in ('morning','evening','weekly')),
  title text,
  items jsonb,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists routine_completions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  routine_id uuid references routines(id) on delete cascade,
  completion_date date,
  items_completed jsonb,
  total_items integer,
  completed_items integer,
  xp_earned integer,
  created_at timestamptz default now(),
  unique(user_id, routine_id, completion_date)
);

create table if not exists streaks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  category text,
  current_streak integer default 0,
  longest_streak integer default 0,
  last_completed_date date,
  streak_started_at timestamptz
);

create table if not exists streak_milestones (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  category text,
  milestone_days integer,
  achieved_at timestamptz,
  reward_type text check (reward_type in ('discipline_stat_boost','xp_multiplier','both')),
  reward_applied boolean default false
);

create table if not exists onboarding_responses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  question text,
  answer text,
  turn_order integer,
  created_at timestamptz default now()
);

create table if not exists school_uploads (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  filename text,
  parsed_content text,
  quests_generated integer,
  uploaded_at timestamptz default now()
);

create table if not exists xp_log (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  amount integer,
  reason text,
  quest_id uuid references quests(id) on delete set null,
  logged_at timestamptz default now()
);

create table if not exists system_messages (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) on delete cascade,
  message text,
  message_type text check (message_type in ('greeting','quest_complete','penalty','level_up','idle_warning','encouragement','check_in_response','streak_milestone','goal_achieved','chain_unlocked','routine_complete')),
  read boolean default false,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
create policy "Users access own profile only" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);

alter table stats enable row level security;
create policy "Users access own data only" on stats for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table stat_history enable row level security;
create policy "Users access own data only" on stat_history for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table quests enable row level security;
create policy "Users access own data only" on quests for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table goals enable row level security;
create policy "Users access own data only" on goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table goal_milestones enable row level security;
create policy "Users access own data only" on goal_milestones for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table daily_logs enable row level security;
create policy "Users access own data only" on daily_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table routines enable row level security;
create policy "Users access own data only" on routines for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table routine_completions enable row level security;
create policy "Users access own data only" on routine_completions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table streaks enable row level security;
create policy "Users access own data only" on streaks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table streak_milestones enable row level security;
create policy "Users access own data only" on streak_milestones for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table onboarding_responses enable row level security;
create policy "Users access own data only" on onboarding_responses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table school_uploads enable row level security;
create policy "Users access own data only" on school_uploads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table xp_log enable row level security;
create policy "Users access own data only" on xp_log for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
alter table system_messages enable row level security;
create policy "Users access own data only" on system_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('character-models', 'character-models', true)
on conflict (id) do nothing;

create policy "Users view own character models"
  on storage.objects for select
  using (bucket_id = 'character-models' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users upload own character models"
  on storage.objects for insert
  with check (bucket_id = 'character-models' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users update own character models"
  on storage.objects for update
  using (bucket_id = 'character-models' and auth.uid()::text = (storage.foldername(name))[1])
  with check (bucket_id = 'character-models' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users delete own character models"
  on storage.objects for delete
  using (bucket_id = 'character-models' and auth.uid()::text = (storage.foldername(name))[1]);
