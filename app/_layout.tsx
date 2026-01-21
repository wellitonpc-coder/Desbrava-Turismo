import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; // <--- Importante
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
// Troquei Ship por Anchor para combinar com a tela
import { Anchor, Compass, Heart } from 'lucide-react-native';
import '../global.css';

// Cria o cliente que gerencia o cache dos dados
const queryClient = new QueryClient();

export default function Layout() {
  return (
    // "Abraça" o app com o provedor de dados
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
            paddingTop: 10
          },
          tabBarActiveTintColor: '#059669', // Emerald 600
          tabBarInactiveTintColor: '#9ca3af', // Gray 400
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Explorar',
            tabBarIcon: ({ color }) => <Compass size={24} color={color} />,
          }}
        />
        
        {/* CORREÇÃO AQUI: O nome deve ser "fluvial" (igual ao arquivo fluvial.tsx) */}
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

        {/* Esconde telas que não são abas */}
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
            href: null, // Esconde da barra de baixo
            tabBarStyle: { display: 'none' } // Esconde a barra quando estiver nesta tela
          }}
        />

        <Tabs.Screen
           name="login"
           options={{
            href: null,
            tabBarStyle: { display: 'none' }, // Esconde a barra de navegação
            headerShown: false, // Garante que não tenha cabeçalho padrão
          }}
        />
      </Tabs>
    </QueryClientProvider>
  );
}