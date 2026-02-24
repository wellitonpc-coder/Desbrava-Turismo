import { supabase } from '@/lib/supabase';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Clock, MapPin, MessageCircle, Ticket } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Linking, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

export default function BoatDetailsScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [boat, setBoat] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Garante que pegamos o ID mesmo se vier como array ou string
    const id = Array.isArray(params.id) ? params.id[0] : params.id;
    if (id) {
      fetchBoatDetails(id);
    } else {
      setLoading(false); // Para de carregar se não tiver ID
    }
  }, [params.id]);

  async function fetchBoatDetails(boatId: string) {
    try {
      const { data, error } = await supabase
        .from('boats')
        .select('*')
        .eq('id', boatId) // Usa o ID tratado
        .single();

      if (error) throw error;
      setBoat(data);
    } catch (error) {
      console.log("Erro ao buscar barco:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleWhatsapp() {
    if (!boat) return;
    const text = `Olá! Gostaria de informações sobre o barco ${boat.name} para ${boat.destination}.`;
    Linking.openURL(`https://wa.me/5596991234567?text=${encodeURIComponent(text)}`);
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#059669" />
      </View>
    );
  }

  if (!boat) {
    return (
      <View className="flex-1 justify-center items-center px-10">
        <Ticket size={50} color="#E5E7EB" />
        <Text className="text-gray-500 mt-4 text-center">
          Não foi possível carregar os detalhes deste barco. Tente voltar e clicar novamente.
        </Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-6 bg-emerald-50 px-6 py-3 rounded-xl">
           <Text className="text-emerald-700 font-bold">Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="h-72 w-full relative">
          <Image source={{ uri: boat.image_url }} className="w-full h-full" resizeMode="cover" />
          <View className="absolute inset-0 bg-black/30" />
          <TouchableOpacity onPress={() => router.back()} className="absolute top-12 left-6 bg-white/20 backdrop-blur-md p-3 rounded-full">
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <View className="absolute bottom-6 left-6 right-6">
            <View className="bg-emerald-600 self-start px-3 py-1 rounded-lg mb-2">
              <Text className="text-white font-bold text-xs">Viagem Fluvial</Text>
            </View>
            <Text className="text-white font-extrabold text-3xl shadow-md">{boat.name}</Text>
          </View>
        </View>

        <View className="flex-1 bg-white -mt-6 rounded-t-[32px] px-6 pt-8 pb-10">
          <View className="flex-row justify-between items-center mb-8">
            <View>
              <Text className="text-gray-400 font-bold text-xs uppercase mb-1">Valor da Passagem</Text>
              <Text className="text-emerald-700 font-extrabold text-3xl">{boat.price}</Text>
            </View>
            <View className="items-end">
              <Text className="text-gray-400 font-bold text-xs uppercase mb-1">Destino Final</Text>
              <View className="flex-row items-center bg-blue-50 px-3 py-1.5 rounded-full">
                <MapPin size={16} color="#2563EB" />
                <Text className="text-blue-700 font-bold ml-1">{boat.destination}</Text>
              </View>
            </View>
          </View>

          <View className="h-[1px] bg-gray-100 mb-8" />
          <Text className="text-gray-900 font-bold text-xl mb-4">Informações de Embarque</Text>
          
          <View className="bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-6">
            <View className="flex-row items-start mb-4">
               <View className="bg-orange-100 p-2 rounded-full mr-3"><Clock size={20} color="#EA580C" /></View>
               <View>
                 <Text className="text-gray-900 font-bold text-base">Horário de Saída</Text>
                 <Text className="text-gray-500">{boat.departure_time}</Text>
               </View>
            </View>
            <View className="flex-row items-start">
               <View className="bg-emerald-100 p-2 rounded-full mr-3"><Ticket size={20} color="#059669" /></View>
               <View>
                 <Text className="text-gray-900 font-bold text-base">Tipo de Embarcação</Text>
                 <Text className="text-gray-500">Transporte misto (Cargas e Passageiros)</Text>
               </View>
            </View>
          </View>
          <Text className="text-gray-500 leading-6 mb-10">
            Aproveite uma viagem tranquila pelo Rio Amazonas. As embarcações contam com área de redes, camarotes (verificar disponibilidade) e lanchonete a bordo. Chegue com 1 hora de antecedência ao porto.
          </Text>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100">
        <TouchableOpacity onPress={handleWhatsapp} className="w-full bg-emerald-600 py-4 rounded-xl flex-row justify-center items-center shadow-lg active:bg-emerald-700">
          <MessageCircle size={22} color="white" />
          <Text className="text-white font-bold text-lg ml-2">Reservar Passagem</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}