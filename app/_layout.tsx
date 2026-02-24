import { supabase } from '@/lib/supabase';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Tabs, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Anchor, Compass, Heart } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import '../global.css';

// Cria o cliente que gerencia o cache dos dados
const queryClient = new QueryClient();

export default function Layout() {
  const [session, setSession] = useState<any>(null);
  const [initialized, setInitialized] = useState(false);
  const router = useRouter();
  const segments = useSegments();

  // --- LÓGICA DE PROTEÇÃO (O VIGIA) ---
  useEffect(() => {
    // 1. Verifica sessão inicial
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setInitialized(true);
    });

    // 2. Escuta Login/Logout em tempo real
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      
      if (!session) {
        // @ts-ignore
        if (segments[0] !== 'login') {
          router.replace('/login');
        }
      } 
      // @ts-ignore
      else if (session && segments[0] === 'login') {
        router.replace('/');
      }
    });

    return () => subscription.unsubscribe();
  }, [segments]);

  // Tela de Carregamento Inicial
  if (!initialized) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#059669" />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { 
            backgroundColor: '#fff', 
            borderTopWidth: 1, 
            borderColor: '#f3f4f6',
            height: 60,
            paddingBottom: 10,
            paddingTop: 10,
            elevation: 5, // Sombra no Android
            shadowColor: '#000', // Sombra no iOS
            shadowOpacity: 0.1,
            shadowRadius: 4,
          },
          tabBarActiveTintColor: '#059669', // Emerald 600
          tabBarInactiveTintColor: '#9ca3af', // Gray 400
          tabBarLabelStyle: { fontSize: 12, fontWeight: '500' }
        }}
      >
        {/* --- ABAS VISÍVEIS --- */}
        <Tabs.Screen
          name="index"
          options={{
            title: 'Explorar',
            tabBarIcon: ({ color }) => <Compass size={24} color={color} />,
          }}
        />
        
        <Tabs.Screen
          name="fluvial"
          options={{
            title: 'Fluvial',
            tabBarIcon: ({ color }) => <Anchor size={24} color={color} />,
          }}
        />

        <Tabs.Screen
          name="favorites"
          options={{
            title: 'Favoritos',
            tabBarIcon: ({ color }) => <Heart size={24} color={color} />,
          }}
        />

        {/* --- TELAS ESCONDIDAS (href: null) --- */}
        
        {/* Adicionado: Detalhes do Barco */}
        <Tabs.Screen
          name="boat-details"
          options={{
            href: null, // Não aparece ícone na barra
            tabBarStyle: { display: 'none' } // Esconde a barra inteira quando estiver nessa tela
          }}
        />

        <Tabs.Screen
          name="place-details"
          options={{
            href: null,
            tabBarStyle: { display: 'none' }
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            href: null,
            tabBarStyle: { display: 'none' }
          }}
        />

        <Tabs.Screen
            name="login"
            options={{
            href: null,
            tabBarStyle: { display: 'none' },
          }}
        />
      </Tabs>
    </QueryClientProvider>
  );
}