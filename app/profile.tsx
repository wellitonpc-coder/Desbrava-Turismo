import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
// Importamos os ícones necessários
import { ArrowLeft, Camera, LogOut, Mail, MapPin, Phone, Save, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  
  // Estados de carregamento (Loading)
  const [loading, setLoading] = useState(true); // Carregando ao abrir a tela
  const [updating, setUpdating] = useState(false); // Carregando ao salvar
  const [session, setSession] = useState<any>(null);

  // --- ESTADO DO FORMULÁRIO (AGORA DADOS REAIS) ---
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    city: '',
    email: '', // O e-mail virá do login, não digitamos
  });

  // --- 1. BUSCAR DADOS AO ABRIR A TELA (USE EFFECT) ---
  useEffect(() => {
    async function getProfile() {
      try {
        setLoading(true);
        
        // Pega a sessão atual (quem está logado)
        const { data: { session } } = await supabase.auth.getSession();
        setSession(session);

        if (!session) {
          // Se não tiver ninguém logado, paramos aqui
          setLoading(false);
          return; 
        }

        // Busca os dados na tabela 'profiles' usando o ID do usuário
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (error && error.code !== 'PGRST116') {
          // PGRST116 é o erro de "nenhum resultado", que é normal no primeiro acesso
          console.warn('Erro ao carregar perfil:', error);
        }

        if (data) {
          // Se achou perfil, preenche o formulário
          setForm({
            full_name: data.full_name || '',
            phone: data.phone || '',
            city: data.city || '',
            email: session.user.email || '', 
          });
        } else {
          // Se é novo, preenche só o email da sessão
          setForm(prev => ({ ...prev, email: session.user.email || '' }));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    getProfile();
  }, []);

  // --- 2. FUNÇÃO DE SALVAR (AGORA NO BANCO) ---
  const handleSave = async () => {
    if (!session?.user) return;
    setUpdating(true); // Ativa o spinner no botão

    try {
      const updates = {
        id: session.user.id, // O ID é a chave principal
        full_name: form.full_name,
        phone: form.phone,
        city: form.city,
        updated_at: new Date(),
      };

      // 'upsert' significa: Se existir, atualiza. Se não, cria.
      const { error } = await supabase.from('profiles').upsert(updates);

      if (error) throw error;
      
      Alert.alert('Sucesso', 'Seus dados foram atualizados!');
      
    } catch (error: any) {
      Alert.alert('Erro', error.message);
    } finally {
      setUpdating(false);
    }
  };

  // --- FUNÇÃO DE LOGOUT (MANTIDA E BLINDADA) ---
  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja realmente sair do aplicativo?', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Sair', 
        style: 'destructive',
        onPress: async () => {
          try {
            await supabase.auth.signOut();
          } catch (error) {
            console.log("Erro ao sair:", error);
          } finally {
            // Garante a navegação mesmo se der erro
            setTimeout(() => {
              router.replace('/login' as any);
            }, 100);
          }
        }
      }
    ]);
  };

  // Se estiver carregando os dados iniciais, mostra tela de loading
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#059669" />
        <Text className="text-gray-500 mt-2">Carregando perfil...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* --- CAPA E FOTO (HEADER) --- */}
        <View className="relative h-64 mb-16">
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' }} 
            className="w-full h-full"
            resizeMode="cover"
          />
          <View className="absolute inset-0 bg-emerald-900/40" />

          {/* Botão Voltar */}
          <View className="absolute top-12 left-5 z-10">
            <TouchableOpacity 
              onPress={() => router.back()}
              className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full items-center justify-center border border-white/20"
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Avatar Flutuante */}
          <View className="absolute -bottom-14 self-center">
            <View className="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-sm relative">
              <Image 
                source={{ uri: 'https://github.com/shadcn.png' }} 
                className="w-full h-full"
              />
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 bg-emerald-600 p-2 rounded-full border-2 border-white shadow-sm">
              <Camera size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* --- FORMULÁRIO --- */}
        <View className="px-6">
          {/* Mostra o nome ou um padrão se estiver vazio */}
          <Text className="text-center text-2xl font-bold text-gray-900">
            {form.full_name || 'Usuário Desbrava'}
          </Text>
          <Text className="text-center text-emerald-600 font-medium mb-8">
            {form.email}
          </Text>

          <View className="gap-5">
            {/* Campo: Nome Completo */}
            <View>
              <Text className="text-sm font-bold text-gray-700 mb-2 ml-1">Nome Completo</Text>
              <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 h-14">
                <User size={20} color="#9CA3AF" />
                <TextInput 
                  value={form.full_name}
                  onChangeText={t => setForm({...form, full_name: t})}
                  placeholder="Seu nome"
                  className="flex-1 ml-3 text-gray-800 font-medium"
                />
              </View>
            </View>

            {/* Campo: E-mail (Leitura apenas) */}
            <View>
              <Text className="text-sm font-bold text-gray-700 mb-2 ml-1">E-mail</Text>
              <View className="flex-row items-center bg-gray-100 border border-gray-200 rounded-xl px-4 h-14">
                <Mail size={20} color="#9CA3AF" />
                <TextInput 
                  value={form.email}
                  editable={false} // Não deixa editar
                  className="flex-1 ml-3 text-gray-500 font-medium"
                />
              </View>
            </View>

            {/* Campo: Telefone */}
            <View>
              <Text className="text-sm font-bold text-gray-700 mb-2 ml-1">Telefone</Text>
              <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 h-14">
                <Phone size={20} color="#9CA3AF" />
                <TextInput 
                  value={form.phone}
                  onChangeText={t => setForm({...form, phone: t})}
                  placeholder="(00) 00000-0000"
                  keyboardType="phone-pad"
                  className="flex-1 ml-3 text-gray-800 font-medium"
                />
              </View>
            </View>

            {/* Campo: Cidade */}
            <View>
              <Text className="text-sm font-bold text-gray-700 mb-2 ml-1">Cidade</Text>
              <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 h-14">
                <MapPin size={20} color="#9CA3AF" />
                <TextInput 
                  value={form.city}
                  onChangeText={t => setForm({...form, city: t})}
                  placeholder="Sua cidade"
                  className="flex-1 ml-3 text-gray-800 font-medium"
                />
              </View>
            </View>
          </View>

          {/* Botão Salvar (Com Feedback Visual) */}
          <TouchableOpacity 
            onPress={handleSave}
            disabled={updating} // Bloqueia clique enquanto salva
            className={`bg-emerald-600 mt-8 py-4 rounded-2xl flex-row justify-center items-center shadow-md shadow-emerald-200 ${updating ? 'opacity-70' : ''}`}
          >
            {updating ? (
              // Mostra bolinha girando enquanto salva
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
            onPress={handleLogout}
            className="mt-4 mb-10 py-4 rounded-2xl flex-row justify-center items-center border border-red-100 bg-red-50"
          >
            <LogOut size={20} color="#EF4444" />
            <Text className="text-red-500 font-bold text-lg ml-2">Sair da Conta</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </View>
  );
}