import { supabase } from '@/lib/supabase';
import { useLocalSearchParams, useRouter } from 'expo-router';
// Importamos o componente de mapa que criamos (funciona no Celular e Web sem erro)
import TravelMap from '@/components/TravelMap';
import { ArrowLeft, Car, MapPin, Share2, Star, Utensils, Waves, Wifi } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

export default function PlaceDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [place, setPlace] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    async function fetchPlace() {
      // Busca os dados do lugar específico pelo ID
      const { data, error } = await supabase
        .from('places')
        .select('*')
        .eq('id', id)
        .single();
      
      if (data) setPlace(data);
      setLoading(false);
    }
    fetchPlace();
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#059669" />
      </View>
    );
  }

  if (!place) return null;

  // Função auxiliar para renderizar ícones baseado nas tags (Amenities)
  const getIconForAmenity = (amenity: string) => {
    if (amenity.includes('Wi-Fi')) return <Wifi size={14} color="#059669" />;
    if (amenity.includes('Estacionamento')) return <Car size={14} color="#059669" />;
    if (amenity.includes('Restaurante') || amenity.includes('Café')) return <Utensils size={14} color="#059669" />;
    if (amenity.includes('Piscina') || amenity.includes('Natureza')) return <Waves size={14} color="#059669" />;
    return <Star size={14} color="#059669" />; // Ícone padrão
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* --- FOTO GRANDE --- */}
        <View className="relative h-72">
          <Image 
            source={{ uri: place.image_url }} 
            className="w-full h-full"
            resizeMode="cover"
          />
          <View className="absolute inset-0 bg-black/20" />
          
          <TouchableOpacity 
            onPress={() => router.back()}
            className="absolute top-12 left-5 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full items-center justify-center"
          >
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>

          <TouchableOpacity 
            className="absolute top-12 right-5 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full items-center justify-center"
          >
            <Share2 size={22} color="white" />
          </TouchableOpacity>
        </View>

        {/* --- CONTEÚDO --- */}
        <View className="px-6 pt-6 -mt-10 bg-white rounded-t-3xl min-h-screen">
          
          {/* Título e Nota */}
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1 mr-4">
              <Text className="text-2xl font-bold text-gray-900 leading-tight">{place.name}</Text>
              <View className="flex-row items-center mt-2">
                <MapPin size={16} color="#6B7280" />
                <Text className="text-gray-500 ml-1 text-sm">{place.address}</Text>
              </View>
            </View>
            
            <View className="bg-emerald-50 px-3 py-1.5 rounded-xl items-center flex-row gap-1">
              <Star size={16} color="#F59E0B" fill="#F59E0B" />
              <Text className="font-bold text-emerald-900 text-lg">{place.rating}</Text>
            </View>
          </View>

          {/* Tags (Amenities) */}
          {place.amenities && (
            <View className="flex-row flex-wrap gap-2 mt-4 mb-6">
              {place.amenities.map((item: string, index: number) => (
                <View key={index} className="flex-row items-center bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                  {getIconForAmenity(item)}
                  <Text className="text-emerald-800 text-xs font-bold ml-1.5">{item}</Text>
                </View>
              ))}
            </View>
          )}

          <View className="h-[1px] bg-gray-100 mb-6" />

          {/* Descrição */}
          <Text className="text-lg font-bold text-gray-900 mb-2">Sobre</Text>
          <Text className="text-gray-500 leading-relaxed text-base mb-6">
            {place.description}
          </Text>

          {/* --- NOVO: MAPA INTERATIVO (Componente Híbrido) --- */}
          {place.latitude && place.longitude && (
             <View className="mb-8">
               <Text className="text-lg font-bold text-gray-900 mb-3">Localização</Text>
               
               {/* O componente decide sozinho se mostra o Mapa (Celular) ou Link (Web) */}
               {/* Isso evita o erro de "native module" no navegador */}
               <TravelMap
                  latitude={place.latitude}
                  longitude={place.longitude}
                  name={place.name}
                  address={place.address}
               />
             </View>
          )}

          {/* Botão de Ação */}
          <View className="pb-10">
            <TouchableOpacity 
              onPress={() => setIsFavorite(!isFavorite)}
              className={`py-4 rounded-2xl flex-row justify-center items-center shadow-sm ${isFavorite ? 'bg-red-50 border border-red-100' : 'bg-emerald-600'}`}
            >
              {isFavorite ? (
                <>
                  <Star size={20} color="#EF4444" fill="#EF4444" />
                  <Text className="text-red-500 font-bold text-lg ml-2">Remover dos Favoritos</Text>
                </>
              ) : (
                <>
                  <Star size={20} color="white" />
                  <Text className="text-white font-bold text-lg ml-2">Adicionar aos Favoritos</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}