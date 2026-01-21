import { supabase } from '@/lib/supabase';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Heart, HeartOff, MapPin, Trash2 } from 'lucide-react-native';
import React from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FavoritesScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();

  // 1. Busca os Favoritos + Dados do Local (Join)
  const { data: favorites = [], isLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('favorites')
        .select('*, places(*)') // Traz os dados da tabela places junto
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  // 2. Função para Deletar
  const deleteFavoriteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('favorites').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['places'] }); // Atualiza a home também
    }
  });

  const handleDelete = (id: number) => {
    Alert.alert("Remover", "Deseja remover este item dos favoritos?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Remover", style: "destructive", onPress: () => deleteFavoriteMutation.mutate(id) }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        
        {/* --- HEADER --- */}
        <View className="px-6 pt-6 pb-6 bg-white border-b border-gray-100">
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-red-50 rounded-full items-center justify-center border border-red-100">
              <Heart size={24} color="#EF4444" fill="#EF4444" />
            </View>
            <View>
              <Text className="text-gray-500 text-xs font-bold uppercase tracking-wider">Sua Coleção</Text>
              <Text className="text-3xl font-bold text-gray-900">Favoritos</Text>
            </View>
          </View>
        </View>

        {/* --- LISTA --- */}
        <View className="px-5 mt-6">
          {isLoading ? (
            <ActivityIndicator size="large" color="#10B981" className="mt-10" />
          ) : favorites.length === 0 ? (
            <View className="items-center justify-center py-20 opacity-50">
              <HeartOff size={48} color="#9CA3AF" />
              <Text className="text-gray-400 mt-4 text-center">Você ainda não salvou nenhum local.</Text>
            </View>
          ) : (
            <View>
              <Text className="text-gray-400 text-sm mb-4 font-medium ml-1">
                {favorites.length} {favorites.length === 1 ? 'item salvo' : 'itens salvos'}
              </Text>

              {favorites.map((favorite: any) => {
                const place = favorite.places;
                if (!place) return null; // Proteção contra dados corrompidos

                return (
                  <TouchableOpacity
                    key={favorite.id}
                    activeOpacity={0.7}
                    onPress={() => router.push({ pathname: "/place-details" as any, params: { id: place.id } })}
                    className="bg-white rounded-2xl shadow-sm mb-4 p-3 flex-row items-center border border-gray-100"
                  >
                    {/* Imagem Pequena */}
                    <Image 
                      source={{ uri: place.images?.[0] || 'https://via.placeholder.com/150' }} 
                      className="w-20 h-20 rounded-xl bg-gray-200"
                      resizeMode="cover"
                    />

                    {/* Informações */}
                    <View className="flex-1 ml-3 h-20 justify-center">
                      <View className="bg-emerald-100 self-start px-2 py-0.5 rounded-md mb-1">
                        <Text className="text-[10px] font-bold text-emerald-700 uppercase">
                          {place.category}
                        </Text>
                      </View>
                      
                      <Text className="font-bold text-gray-800 text-base leading-tight mb-1" numberOfLines={1}>
                        {place.name}
                      </Text>
                      
                      <View className="flex-row items-center">
                        <MapPin size={12} color="#9CA3AF" />
                        <Text className="text-gray-500 text-xs ml-1 flex-1" numberOfLines={1}>
                          {place.address}
                        </Text>
                      </View>
                    </View>

                    {/* Botão de Deletar */}
                    <TouchableOpacity
                      onPress={(e) => {
                        e.stopPropagation();
                        handleDelete(favorite.id);
                      }}
                      className="w-10 h-10 items-center justify-center bg-gray-50 rounded-full ml-2"
                    >
                      <Trash2 size={18} color="#F87171" />
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}