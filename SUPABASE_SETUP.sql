-- ============================================================
-- COLE ESSE SQL NO EDITOR DO SUPABASE
-- Project Settings > SQL Editor > New Query
-- ============================================================

-- Perfis de usuário
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name TEXT,
  email TEXT,
  avatar_url TEXT,
  invite_code TEXT UNIQUE,
  couple_id UUID,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Casais
CREATE TABLE couples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id UUID REFERENCES profiles(id),
  user2_id UUID REFERENCES profiles(id),
  since_date DATE,
  love_quote TEXT,
  quote_author_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lugares
CREATE TABLE places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID REFERENCES couples(id) ON DELETE CASCADE,
  created_by UUID REFERENCES profiles(id),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  type TEXT DEFAULT 'passeio',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Eventos / Rolês
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID REFERENCES couples(id) ON DELETE CASCADE,
  created_by UUID REFERENCES profiles(id),
  event_date DATE NOT NULL,
  goal TEXT,
  meeting_point TEXT,
  lunch TEXT,
  dinner TEXT,
  gifts TEXT,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- POLÍTICAS DE SEGURANÇA (Row Level Security)
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE couples ENABLE ROW LEVEL SECURITY;
ALTER TABLE places ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Profiles: cada um vê o próprio e o do par
CREATE POLICY "profiles_select" ON profiles FOR SELECT USING (
  id = auth.uid() OR
  couple_id IN (SELECT id FROM couples WHERE user1_id = auth.uid() OR user2_id = auth.uid())
);
CREATE POLICY "profiles_update" ON profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "profiles_insert" ON profiles FOR INSERT WITH CHECK (id = auth.uid());

-- Couples: membros do casal
CREATE POLICY "couples_select" ON couples FOR SELECT USING (user1_id = auth.uid() OR user2_id = auth.uid());
CREATE POLICY "couples_update" ON couples FOR UPDATE USING (user1_id = auth.uid() OR user2_id = auth.uid());
CREATE POLICY "couples_insert" ON couples FOR INSERT WITH CHECK (user1_id = auth.uid() OR user2_id = auth.uid());

-- Places: membros do casal
CREATE POLICY "places_all" ON places USING (
  couple_id IN (SELECT id FROM couples WHERE user1_id = auth.uid() OR user2_id = auth.uid())
);

-- Events: membros do casal
CREATE POLICY "events_all" ON events USING (
  couple_id IN (SELECT id FROM couples WHERE user1_id = auth.uid() OR user2_id = auth.uid())
);

-- ============================================================
-- STORAGE: bucket para fotos
-- ============================================================
INSERT INTO storage.buckets (id, name, public) VALUES ('couple-photos', 'couple-photos', true);

CREATE POLICY "photos_upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'couple-photos' AND auth.uid() IS NOT NULL);
CREATE POLICY "photos_update" ON storage.objects FOR UPDATE USING (bucket_id = 'couple-photos' AND auth.uid() IS NOT NULL);
CREATE POLICY "photos_select" ON storage.objects FOR SELECT USING (bucket_id = 'couple-photos');

-- ============================================================
-- REALTIME: habilitar tabelas para sincronização ao vivo
-- ============================================================
ALTER PUBLICATION supabase_realtime ADD TABLE profiles;
ALTER PUBLICATION supabase_realtime ADD TABLE couples;
ALTER PUBLICATION supabase_realtime ADD TABLE places;
ALTER PUBLICATION supabase_realtime ADD TABLE events;
