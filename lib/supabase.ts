import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// ⚠️ COLOQUE SUAS CHAVES REAIS AQUI
const supabaseUrl = 'https://ttdjekhnnivknsnmxvin.supabase.co';
const supabaseAnonKey = 'sb_publishable_858urN9KewMWOwX7TRysjA_uNCqcP01';

// --- ADAPTADOR DE ARMAZENAMENTO BLINDADO ---
// Isso impede o erro "window is not defined" e agrada o TypeScript
const ExpoStorage = {
  getItem: (key: string) => {
    // Se não tiver "window" (estamos no servidor), retorna nulo sem erro
    if (typeof window === 'undefined') {
      return Promise.resolve(null);
    }
    return AsyncStorage.getItem(key);
  },
  setItem: (key: string, value: string) => {
    if (typeof window === 'undefined') {
      return Promise.resolve();
    }
    return AsyncStorage.setItem(key, value);
  },
  removeItem: (key: string) => {
    if (typeof window === 'undefined') {
      return Promise.resolve();
    }
    return AsyncStorage.removeItem(key);
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoStorage, // <--- Usamos nosso adaptador aqui
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});