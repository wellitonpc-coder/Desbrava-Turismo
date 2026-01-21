import { supabase } from '@/lib/supabase';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Compass, MapPin, Search, Sparkles } from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Componentes locais (vamos criar/atualizar eles logo abaixo)
import CategoryFilter from '@/components/tourism/CategoryFilter';
import PlaceCard from '@/components/tourism/PlaceCard';

const { width } = Dimensions.get('window');

export default function Home() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');

  // --- BUSCA DADOS DO SUPABASE ---
  const { data: places = [], isLoading } = useQuery({
    queryKey: ['places'],
    queryFn: async () => {
      const { data, error } = await supabase.from('places').select('*');
      if (error) throw error;
      return data || [];
    },
  });

  const { data: favorites = [] } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const { data } = await supabase.from('favorites').select('*');
      return data || [];
    },
  });

  // --- LÓGICA DE FAVORITOS ---
  const toggleFavoriteMutation = useMutation({
    mutationFn: async (place: any) => {
      const existing = favorites.find((f: any) => f.place_id === place.id);
      if (existing) {
        await supabase.from('favorites').delete().eq('id', existing.id);
      } else {
        await supabase.from('favorites').insert({
          place_id: place.id,
          // Como não salvamos nome/foto na tabela favorites do banco SQL real (usamos JOIN),
          // aqui enviamos apenas o ID. O resto o JOIN resolve.
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    }
  });

  const isFavorite = (placeId: number) => favorites.some((f: any) => f.place_id === placeId);

  // --- FILTROS ---
  const filteredPlaces = places.filter((place: any) => {
    const matchesCategory = activeCategory === 'Todos' || place.category === activeCategory;
    const matchesSearch = place.name?.toLowerCase().includes(searchText.toLowerCase()) ||
                          place.address?.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* --- HERO SECTION (A parte verde bonita) --- */}
        <View className="relative h-[340px]">
          {/* Imagem de Fundo */}
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' }} 
            className="absolute w-full h-full"
            resizeMode="cover"
          />
          
          {/* Gradiente Verde por cima */}
          <LinearGradient
            colors={['rgba(6, 78, 59, 0.85)', 'rgba(6, 95, 70, 0.7)', 'rgba(6, 78, 59, 0.95)']}
            className="absolute inset-0"
          />
          
          <SafeAreaView className="flex-1 px-5 pt-2">
            {/* Header Topo */}
            <View className="flex-row justify-between items-start mb-6">
              <View>
                <View className="flex-row items-center gap-2 mb-1">
                  <Sparkles size={16} color="#FBBF24" fill="#FBBF24" />
                  <Text className="text-emerald-200 text-sm font-medium">Bem-vindo ao Meio do Mundo</Text>
                </View>
                <Text className="text-white text-3xl font-bold max-w-[250px] leading-tight">
                  Explore o Amapá
                </Text>
              </View>
              
            
              {/* Logo / Avatar - Agora clicável */}
               <TouchableOpacity 
                 onPress={() => router.push('/profile' as any)}
                 className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 overflow-hidden items-center justify-center active:bg-white/30"
                  >
                 <Image 
                    source={{ uri: 'https://github.com/shadcn.png' }} 
                    className="w-full h-full" 
                  />
               </TouchableOpacity>
            </View>

            {/* Stats (Cards transparentes) */}
            <View className="flex-row gap-4 mt-2">
               <View className="flex-row items-center gap-3 bg-white/10 p-2 pr-4 rounded-2xl backdrop-blur-md border border-white/10">
                 <View className="w-10 h-10 rounded-xl bg-white/20 items-center justify-center">
                   <MapPin size={20} color="white" />
                 </View>
                 <View>
                   <Text className="text-white font-bold text-lg">{places.length}+</Text>
                   <Text className="text-emerald-200 text-xs">Destinos</Text>
                 </View>
               </View>

               <View className="flex-row items-center gap-3 bg-white/10 p-2 pr-4 rounded-2xl backdrop-blur-md border border-white/10">
                 <View className="w-10 h-10 rounded-xl bg-white/20 items-center justify-center">
                   <Compass size={20} color="white" />
                 </View>
                 <View>
                   <Text className="text-white font-bold text-lg">7</Text>
                   <Text className="text-emerald-200 text-xs">Categorias</Text>
                 </View>
               </View>
            </View>
          </SafeAreaView>
        </View>

        {/* --- BARRA DE BUSCA FLUTUANTE --- */}
        <View className="px-5 -mt-7 mb-6">
          <View className="flex-row items-center bg-white rounded-2xl px-4 h-14 shadow-lg shadow-emerald-900/20">
            <Search size={22} color="#9CA3AF" />
            <TextInput 
              className="ml-3 flex-1 text-gray-800 text-base h-full"
              placeholder="Buscar destinos, atrações..."
              placeholderTextColor="#9CA3AF"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {/* --- CATEGORIAS --- */}
        <View className="mb-8">
          <CategoryFilter 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />
        </View>

        {/* --- LISTA DE RESULTADOS --- */}
        <View className="px-5">
          <View className="flex-row justify-between items-end mb-4">
             <View>
                <Text className="text-xl font-bold text-gray-800">
                  {activeCategory === 'Todos' ? 'Todos os Destinos' : activeCategory}
                </Text>
                <Text className="text-gray-500 text-sm mt-1">
                  {filteredPlaces.length} locais encontrados
                </Text>
             </View>
          </View>

          {isLoading ? (
             <Text className="text-center text-gray-400 py-10">Carregando...</Text>
          ) : filteredPlaces.length === 0 ? (
             <View className="items-center py-10">
               <Search size={40} color="#D1D5DB" />
               <Text className="text-gray-400 mt-2">Nenhum local encontrado</Text>
             </View>
          ) : (
            <View className="gap-5">
              {filteredPlaces.map((place: any) => (
                <PlaceCard 
                  key={place.id} 
                  place={place} 
                  isFavorite={isFavorite(place.id)}
                  onFavorite={() => toggleFavoriteMutation.mutate(place)}
                />
              ))}
            </View>
          )}
        </View>

      </ScrollView>
    </View>
  );
}