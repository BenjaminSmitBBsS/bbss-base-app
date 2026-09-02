/*
# Bulletin Board System schema

Creates the core tables for a community message board where signed-in members
browse topic boards, start discussion threads, and post replies.

1. New Tables
   - `profiles`
     - `id` (uuid, pk, references auth.users) — the member
     - `username` (text, unique) — public display name
     - `created_at` (timestamptz)
   - `boards`
     - `id` (uuid, pk)
     - `slug` (text, unique) — url-friendly key
     - `name` (text) — board title
     - `description` (text) — short blurb
     - `position` (int) — display order
     - `created_at` (timestamptz)
   - `threads`
     - `id` (uuid, pk)
     - `board_id` (uuid, references boards)
     - `user_id` (uuid, references auth.users, default auth.uid()) — author
     - `title` (text)
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz) — bumped on new replies
   - `posts`
     - `id` (uuid, pk)
     - `thread_id` (uuid, references threads)
     - `user_id` (uuid, references auth.users, default auth.uid()) — author
     - `body` (text)
     - `created_at` (timestamptz)

2. Security
   - RLS enabled on all four tables.
   - `profiles`, `boards`, `threads`, `posts` are readable by any authenticated
     member (a shared community space behind a login gate).
   - `boards` are seeded/admin content: no member insert/update/delete policies.
   - Members may create threads/posts and may edit or delete only their own.
   - Members may insert and update only their own profile row.

3. Seed Data
   - Inserts a starter set of boards so the app is populated on first run.

4. Notes
   1. Owner columns default to `auth.uid()` so inserts that omit the author still
      satisfy the RLS write check.
   2. Indexes added on foreign keys and ordering columns for list performance.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS boards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  position int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS threads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  board_id uuid NOT NULL REFERENCES boards(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id uuid NOT NULL REFERENCES threads(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  body text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS threads_board_id_idx ON threads(board_id);
CREATE INDEX IF NOT EXISTS threads_updated_at_idx ON threads(updated_at DESC);
CREATE INDEX IF NOT EXISTS posts_thread_id_idx ON posts(thread_id);
CREATE INDEX IF NOT EXISTS posts_created_at_idx ON posts(created_at);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- profiles
DROP POLICY IF EXISTS "read_profiles" ON profiles;
CREATE POLICY "read_profiles" ON profiles FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- boards (read-only community content)
DROP POLICY IF EXISTS "read_boards" ON boards;
CREATE POLICY "read_boards" ON boards FOR SELECT
  TO authenticated USING (true);

-- threads
DROP POLICY IF EXISTS "read_threads" ON threads;
CREATE POLICY "read_threads" ON threads FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "insert_own_threads" ON threads;
CREATE POLICY "insert_own_threads" ON threads FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_threads" ON threads;
CREATE POLICY "update_own_threads" ON threads FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_threads" ON threads;
CREATE POLICY "delete_own_threads" ON threads FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- posts
DROP POLICY IF EXISTS "read_posts" ON posts;
CREATE POLICY "read_posts" ON posts FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "insert_own_posts" ON posts;
CREATE POLICY "insert_own_posts" ON posts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_posts" ON posts;
CREATE POLICY "update_own_posts" ON posts FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_posts" ON posts;
CREATE POLICY "delete_own_posts" ON posts FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- seed boards
INSERT INTO boards (slug, name, description, position) VALUES
  ('general', 'General Discussion', 'Talk about anything and everything.', 1),
  ('introductions', 'Introductions', 'New here? Say hello and tell us about yourself.', 2),
  ('tech', 'Tech & Hardware', 'Computers, gadgets, retro machines and modern rigs.', 3),
  ('retro', 'Retro Corner', 'BBS nostalgia, old-school games, and vintage computing.', 4),
  ('offtopic', 'Off Topic', 'Everything that does not fit anywhere else.', 5)
ON CONFLICT (slug) DO NOTHING;
