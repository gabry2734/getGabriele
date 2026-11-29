---
title: "Supabase and Flutter: protecting data with Row Level Security"
date: "2026-11-29"
description: "A practical guide to Supabase Row Level Security in a Flutter app: why you need it, how to write policies and the most common mistakes."
---

When a Flutter app talks directly to Supabase, the `anon` key ends up inside the app. Anyone can extract it. What protects your data is not hiding the key, but Postgres **Row Level Security** (RLS). This guide shows how to use it.

## The problem

Supabase exposes your database through an API. If a table has no RLS enabled, anyone holding the `anon` key can read and write every row. For an app with groups, profiles and rankings, that means one user could read everyone's data.

## Step 1: enable RLS

For every table in the public schema:

```sql
alter table public.profiles enable row level security;
```

With RLS enabled and no policies, nobody can read or write. That is the safe starting point.

## Step 2: write policies

Example: each user sees and edits only their own profile.

```sql
create policy "User reads own profile"
on public.profiles for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "User updates own profile"
on public.profiles for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );
```

Useful details:

- `using` filters the rows you can see or change.
- `with check` validates the values you write. You almost always need it for `insert` and `update`.
- Writing `(select auth.uid())` instead of `auth.uid()` lets Postgres compute the value once, as the Supabase docs recommend.

## Step 3: use it from Flutter

After login, the client sends the user's token and RLS recognizes it on its own.

```dart
final supabase = Supabase.instance.client;

final profile = await supabase
    .from('profiles')
    .select()
    .eq('user_id', supabase.auth.currentUser!.id)
    .single();
```

The `eq` filter here just selects a single row. Security does not depend on it: even without the filter, the policy would limit results to the user's own rows.

## Common mistakes

1. **Forgetting RLS on a new table.** Check your tables in the Supabase dashboard.
2. **Shipping the `service_role` key in the app.** It bypasses every policy. Keep it on the server only.
3. **Policies without `to authenticated`.** The rule may then apply to logged-out users too.
4. **Not testing with two users.** Log in with two accounts and check that each sees only their own data.

## Conclusion

RLS moves security from the app code to the database. Your Flutter code stays simple and your data stays protected even if someone uses the key outside your app. For a project like Scambio PA, where many users share groups and rankings, it is the first check before release.

Want to know how my projects look? Read [my journey](/en/blog/my-journey/).
