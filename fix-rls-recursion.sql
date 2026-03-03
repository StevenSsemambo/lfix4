-- ================================================================
-- PATCH: Fix infinite recursion in conversation_members RLS
-- Run this in Supabase → SQL Editor
-- ================================================================

-- Drop the recursive policies
drop policy if exists "members_select" on public.conversation_members;
drop policy if exists "members_delete" on public.conversation_members;

-- Re-create members_select using a security definer function
-- This avoids self-referencing the same table inside its own policy
create or replace function public.is_conversation_member(conv_id uuid, uid uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.conversation_members
    where conversation_id = conv_id
      and user_id = uid
  );
$$;

-- New members_select — uses the function instead of a subquery on the same table
create policy "members_select" on public.conversation_members
  for select using (
    public.is_conversation_member(conversation_id, auth.uid())
    or exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.is_public = true
    )
  );

-- New members_delete — same fix
create policy "members_delete" on public.conversation_members
  for delete using (
    user_id = auth.uid()
    or public.is_conversation_member(conversation_id, auth.uid())
  );

-- Also fix messages_select which has the same pattern
drop policy if exists "messages_select" on public.messages;

create policy "messages_select" on public.messages
  for select using (
    public.is_conversation_member(conversation_id, auth.uid())
  );

-- And todo_lists_select
drop policy if exists "todo_lists_select" on public.todo_lists;

create policy "todo_lists_select" on public.todo_lists
  for select using (
    public.is_conversation_member(conversation_id, auth.uid())
  );

-- And events_select
drop policy if exists "events_select" on public.events;

create policy "events_select" on public.events
  for select using (
    public.is_conversation_member(conversation_id, auth.uid())
  );

-- ================================================================
-- DONE. Your existing data is untouched.
-- ================================================================
