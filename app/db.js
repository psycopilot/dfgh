import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Si usas Expo puedes ponerlos en app.json y acceder con Constants.expoConfig.extra
// o usa react-native-config para RN puro
const SUPABASE_URL = 'https://qziomykcdbfwsylyuond.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6aW9teWtjZGJmd3N5bHl1b25kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MjU1NDEsImV4cCI6MjA3MDAwMTU0MX0.zbXds_nVhnmRB58TWig-9rf2vjapG0CybkYP4mQMrzg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // importante en RN
  },
});