import { supabase } from '@/lib/supabase';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ArrowRight, Lock, LogIn, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  
  // Estados para controlar o formulário
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false); // Alterna entre Login e Cadastro

  // --- FUNÇÃO DE AUTENTICAÇÃO ---
  async function handleAuth() {
    setLoading(true);
    
    try {
      if (isRegistering) {
        // --- MODO CADASTRO ---
        const { error } = await supabase.auth.signUp({
          email: email,
          password: password,
        });
        
        if (error) throw error;
        
        Alert.alert('Sucesso!', 'Conta criada. Verifique seu e-mail para confirmar (ou faça login se a confirmação estiver desligada).');
        setIsRegistering(false); // Volta para a tela de login
        
      } else {
        // --- MODO LOGIN ---
        const { error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        });

        if (error) throw error;

        // Se deu certo, vai para a Home
        router.replace('/'); 
      }
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Ocorreu um erro na autenticação.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 bg-emerald-900">
      <StatusBar style="light" />
      
      {/* Imagem de Fundo em tela cheia */}
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1596392996530-58957463f256?w=800' }} 
        className="absolute w-full h-full opacity-60"
        resizeMode="cover"
      />
      
      {/* Gradiente para escurecer e dar leitura */}
      <LinearGradient
        colors={['transparent', '#064E3B']}
        className="absolute inset-0"
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-center px-6"
      >
        {/* --- CABEÇALHO --- */}
        <View className="mb-10 items-center">
          <View className="w-20 h-20 bg-emerald-500 rounded-3xl items-center justify-center mb-4 shadow-lg shadow-emerald-900">
            <LogIn size={40} color="white" />
          </View>
          <Text className="text-white text-4xl font-bold text-center">Desbrava</Text>
          <Text className="text-emerald-200 text-lg text-center mt-2">
            Explore o Amapá como nunca antes.
          </Text>
        </View>

        {/* --- FORMULÁRIO --- */}
        <View className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 gap-4">
          
          {/* Campo E-mail */}
          <View>
            <Text className="text-emerald-100 font-bold mb-2 ml-1">E-mail</Text>
            <View className="flex-row items-center bg-black/20 border border-white/10 rounded-xl px-4 h-14">
              <Mail size={20} color="#A7F3D0" />
              <TextInput 
                value={email}
                onChangeText={setEmail}
                placeholder="seu@email.com"
                placeholderTextColor="#6EE7B7"
                autoCapitalize="none"
                keyboardType="email-address"
                className="flex-1 ml-3 text-white font-medium"
              />
            </View>
          </View>

          {/* Campo Senha */}
          <View>
            <Text className="text-emerald-100 font-bold mb-2 ml-1">Senha</Text>
            <View className="flex-row items-center bg-black/20 border border-white/10 rounded-xl px-4 h-14">
              <Lock size={20} color="#A7F3D0" />
              <TextInput 
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#6EE7B7"
                secureTextEntry
                className="flex-1 ml-3 text-white font-medium"
              />
            </View>
          </View>

          {/* Botão de Ação Principal */}
          <TouchableOpacity 
            onPress={handleAuth}
            disabled={loading}
            className="bg-emerald-500 mt-4 h-14 rounded-xl flex-row items-center justify-center shadow-lg shadow-emerald-900/50"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Text className="text-white font-bold text-lg mr-2">
                  {isRegistering ? 'Criar Conta' : 'Entrar'}
                </Text>
                <ArrowRight size={20} color="white" />
              </>
            )}
          </TouchableOpacity>

        </View>

        {/* --- RODAPÉ (Trocar entre Login/Cadastro) --- */}
        <TouchableOpacity 
          onPress={() => setIsRegistering(!isRegistering)}
          className="mt-8 items-center py-4"
        >
          <Text className="text-emerald-100">
            {isRegistering ? 'Já tem uma conta?' : 'Ainda não tem conta?'}
            <Text className="text-white font-bold underline ml-1">
              {isRegistering ? ' Faça Login' : ' Cadastre-se'}
            </Text>
          </Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </View>
  );
}