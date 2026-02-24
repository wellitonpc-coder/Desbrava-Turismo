import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
import { ArrowLeft, LogOut, MapPin, Save, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [session, setSession] = useState<any>(null);
  
  // Dados do Perfil
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    getProfile();
  }, []);

  async function getProfile() {
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      // Se não tiver sessão, já chuta pro login
      if (sessionError || !session) {
        router.replace('/login');
        return;
      }

      setSession(session);
      setEmail(session.user.email || '');

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, city')
        .eq('id', session.user.id)
        .single();

      if (data) {
        setFullName(data.full_name || '');
        setCity(data.city || '');
      }
    } catch (error) {
      console.log('Erro ao carregar perfil:', error);
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile() {
    setSaving(true);
    try {
      const updates = {
        id: session?.user.id,
        full_name: fullName,
        city: city,
        updated_at: new Date(),
      };

      const { error } = await supabase.from('profiles').upsert(updates);

      if (error) throw error;
      Alert.alert('Sucesso', 'Perfil atualizado!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o perfil.');
    } finally {
      setSaving(false);
    }
  }

  // --- FUNÇÃO DE LOGOUT (FORÇA BRUTA) ---
  async function handleSignOut() {
    Alert.alert(
      "Sair da conta",
      "Tem certeza que deseja sair?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sair", 
          style: "destructive", 
          onPress: async () => {
            try {
              // 1. Apaga o token do Supabase
              await supabase.auth.signOut();
            } catch (error) {
              console.log("Erro ao deslogar (mas vamos sair mesmo assim)", error);
            } finally {
              // 2. FORÇA A SAÍDA, independente de erro ou do _layout
              router.replace('/login');
            }
          }
        }
      ]
    );
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#059669" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" />
      
      {/* Cabeçalho */}
      <View className="flex-row items-center px-6 pt-12 pb-4 bg-white border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-gray-900">Meu Perfil</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-8">
        
        {/* Avatar */}
        <View className="items-center mb-8">
          <View className="w-24 h-24 bg-emerald-100 rounded-full items-center justify-center mb-3 border-4 border-white shadow-sm">
            <User size={40} color="#059669" />
          </View>
          <Text className="text-gray-500 text-sm">{email}</Text>
        </View>

        {/* Formulário */}
        <View className="space-y-4">
          <View>
            <Text className="text-gray-700 font-bold mb-2 ml-1">Nome Completo</Text>
            <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 py-3">
              <User size={20} color="#9CA3AF" />
              <TextInput 
                value={fullName}
                onChangeText={setFullName}
                placeholder="Seu nome"
                className="flex-1 ml-3 text-gray-900"
              />
            </View>
          </View>

          <View className="mt-4">
            <Text className="text-gray-700 font-bold mb-2 ml-1">Cidade</Text>
            <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 py-3">
              <MapPin size={20} color="#9CA3AF" />
              <TextInput 
                value={city}
                onChangeText={setCity}
                placeholder="Ex: Macapá"
                className="flex-1 ml-3 text-gray-900"
              />
            </View>
          </View>
        </View>

        {/* Botão Salvar */}
        <TouchableOpacity 
          onPress={updateProfile}
          disabled={saving}
          className="bg-emerald-600 mt-8 py-4 rounded-xl flex-row justify-center items-center shadow-sm active:bg-emerald-700"
        >
          {saving ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Save size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">Salvar Alterações</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Botão Sair */}
        <TouchableOpacity 
          onPress={handleSignOut}
          className="mt-6 py-4 rounded-xl flex-row justify-center items-center border border-red-100 bg-red-50 active:bg-red-100"
        >
          <LogOut size={20} color="#EF4444" />
          <Text className="text-red-500 font-bold text-lg ml-2">Sair da conta</Text>
        </TouchableOpacity>

        <View className="h-20" /> 
      </ScrollView>
    </View>
  );
}