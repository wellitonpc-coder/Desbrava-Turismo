import { supabase } from '@/lib/supabase';
import { useQuery } from '@tanstack/react-query';
import { Anchor, ArrowRight, Clock, Users } from 'lucide-react-native';
import React from 'react';
import { ActivityIndicator, Image, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FluvialScreen() {
  
  const { data: routes = [], isLoading } = useQuery({
    queryKey: ['routes'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('routes')
        .select('*')
        .order('price', { ascending: true });
      if (error) throw error;
      return data || [];
    },
  });

  // --- FUNÇÃO NOVA: ABRIR WHATSAPP ---
  const handleReservation = (route: any) => {
    // Número fictício da agência (Troque pelo real se tiver)
    const phoneNumber = "559699112233"; 
    
    // Cria a mensagem personalizada
    const message = `Olá! Vi no app Desbrava Turismo e gostaria de reservar passagem para o barco *${route.name}* (Destino: ${route.destination}, Saída: ${route.departure_time}).`;
    
    // Cria o link universal do WhatsApp
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    // Tenta abrir o WhatsApp. Se falhar (ex: simulador sem whats), abre no navegador.
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        // Fallback para web se não tiver o app instalado
        Linking.openURL(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`);
      }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* HEADER */}
        <View className="px-6 pt-6 mb-6">
          <View className="flex-row items-center gap-3 mb-2">
            <View className="w-10 h-10 bg-emerald-100 rounded-xl items-center justify-center">
              <Anchor size={20} color="#059669" />
            </View>
            <Text className="text-emerald-700 font-bold uppercase text-xs tracking-wider">Navegação Fluvial</Text>
          </View>
          <Text className="text-3xl font-bold text-gray-900">Horários & Barcos</Text>
          <Text className="text-gray-500 mt-1">Encontre as melhores rotas fluviais da região.</Text>
        </View>

        {/* BANNER */}
        <View className="mx-5 bg-emerald-600 rounded-3xl p-6 mb-8 shadow-lg shadow-emerald-200 relative overflow-hidden">
          <View className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500 rounded-full opacity-50" />
          <View className="z-10">
             <Text className="text-white font-bold text-xl mb-1">Viaje pelo Amazonas</Text>
             <Text className="text-emerald-100 text-sm max-w-[200px]">
               Confira as saídas diárias do Porto de Santana e Macapá.
             </Text>
          </View>
        </View>

        {/* LISTA */}
        <View className="px-5">
          <Text className="text-lg font-bold text-gray-800 mb-4">Rotas Disponíveis</Text>

          {isLoading ? (
            <ActivityIndicator size="large" color="#059669" />
          ) : (
            <View className="gap-6">
              {routes.map((route: any) => (
                <View key={route.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                  
                  {/* FOTO E PREÇO */}
                  <View className="h-40 w-full relative">
                    <Image 
                      source={{ uri: route.image_url }} 
                      className="w-full h-full"
                      resizeMode="cover"
                    />
                    <View className="absolute inset-0 bg-black/20" />
                    
                    <View className="absolute bottom-4 left-4">
                      <Text className="text-white font-bold text-xl shadow-sm">{route.name}</Text>
                    </View>

                    <View className="absolute bottom-4 right-4 bg-emerald-500 px-3 py-1.5 rounded-lg shadow-sm">
                      <Text className="text-white font-bold">R$ {route.price}</Text>
                    </View>
                  </View>

                  {/* INFORMAÇÕES */}
                  <View className="p-5">
                    <View className="flex-row items-center justify-between mb-6">
                      <View className="items-center w-1/3">
                        <Text className="text-xs text-gray-400 font-bold uppercase mb-1">SAÍDA</Text>
                        <Text className="font-bold text-gray-800 text-lg" numberOfLines={1}>{route.origin}</Text>
                        <Text className="text-emerald-600 font-bold">{route.departure_time}</Text>
                      </View>

                      <View className="items-center flex-1">
                         <View className="h-[1px] bg-gray-200 w-full absolute top-4" />
                         <View className="bg-white px-2 z-10">
                            <Clock size={16} color="#9CA3AF" />
                         </View>
                         <Text className="text-xs text-gray-400 mt-1">{route.duration}</Text>
                      </View>

                      <View className="items-center w-1/3">
                        <Text className="text-xs text-gray-400 font-bold uppercase mb-1">DESTINO</Text>
                        <Text className="font-bold text-gray-800 text-lg" numberOfLines={1}>{route.destination}</Text>
                      </View>
                    </View>

                    <View className="flex-row justify-between items-center bg-gray-50 p-3 rounded-xl mb-4">
                      <View className="flex-row gap-1">
                         {route.days?.slice(0,3).map((d: string) => (
                           <Text key={d} className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded-md text-gray-600 font-medium">{d}</Text>
                         ))}
                         {route.days?.length > 3 && (
                           <Text className="text-[10px] text-gray-400 py-1">+ {route.days.length - 3}</Text>
                         )}
                      </View>
                      <View className="flex-row items-center gap-1">
                         <Users size={14} color="#9CA3AF" />
                         <Text className="text-xs text-gray-500">{route.capacity} vagas</Text>
                      </View>
                    </View>

                    {/* BOTÃO FUNCIONAL */}
                    <TouchableOpacity 
                      onPress={() => handleReservation(route)}
                      className="bg-emerald-600 py-3 rounded-xl flex-row justify-center items-center shadow-sm shadow-emerald-200 active:opacity-80"
                    >
                       <Text className="text-white font-bold mr-2">Reservar via WhatsApp</Text>
                       <ArrowRight size={18} color="white" />
                    </TouchableOpacity>

                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}