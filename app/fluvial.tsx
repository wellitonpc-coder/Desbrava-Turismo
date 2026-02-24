import { supabase } from '@/lib/supabase';
import { Link } from 'expo-router'; // <--- IMPORTANTE: O Link para navegar
import { Anchor, Clock, MapPin, Ticket } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native';

export default function FluvialScreen() {
  const [boats, setBoats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // --- O "MOTOR" QUE BUSCA OS DADOS ---
  // Roda assim que a tela abre
  useEffect(() => {
    fetchBoats();
  }, []);

  async function fetchBoats() {
    try {
      // Busca na tabela 'boats' que criamos no Supabase
      // Ordena pelos mais recentes (opcional)
      const { data, error } = await supabase
        .from('boats')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Erro Supabase:", error);
      } 
      
      if (data) {
        setBoats(data);
      }
    } catch (error) {
      console.log('Erro geral:', error);
    } finally {
      setLoading(false);
    }
  }

  // --- O DESENHO DO CARD DO BARCO ---
  const renderBoatCard = ({ item }: { item: any }) => (
    // <Link> é o segredo. Ele transforma o botão em um "portal" para a outra tela.
    // Passamos o ID do barco na URL para saber qual carregar depois.
    <Link href={`/boat-details?id=${item.id}`} asChild>
      <TouchableOpacity className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-5 overflow-hidden active:opacity-95">
        
        {/* Foto do Barco */}
        <View className="h-40 w-full relative">
          <Image 
            source={{ uri: item.image_url }} 
            className="w-full h-full"
            resizeMode="cover"
          />
          {/* Etiqueta de Preço (Verde) */}
          <View className="absolute top-3 right-3 bg-emerald-600 px-3 py-1 rounded-lg shadow-sm">
            <Text className="text-white font-bold text-xs">{item.price}</Text>
          </View>
          
          {/* Nome do Barco (Com fundo escuro para leitura) */}
          <View className="absolute bottom-0 left-0 right-0 p-3 bg-black/40">
             <Text className="text-white font-bold text-lg">{item.name}</Text>
          </View>
        </View>

        {/* Informações de Texto */}
        <View className="p-4">
          <View className="flex-row justify-between items-start mb-4">
            
            {/* Bloco do Destino */}
            <View className="flex-row items-center flex-1 mr-2">
              <MapPin size={18} color="#059669" />
              <View className="ml-2">
                <Text className="text-gray-400 text-[10px] font-bold uppercase">Destino</Text>
                <Text className="text-gray-900 font-bold text-sm">{item.destination}</Text>
              </View>
            </View>

            {/* Bloco do Horário */}
            <View className="flex-row items-center flex-1">
              <Clock size={18} color="#F59E0B" />
              <View className="ml-2">
                <Text className="text-gray-400 text-[10px] font-bold uppercase">Saída</Text>
                <Text className="text-gray-900 font-medium text-xs flex-wrap">
                  {item.departure_time}
                </Text>
              </View>
            </View>
          </View>

          {/* Botão Visual "Ver Detalhes" */}
          <View className="w-full bg-emerald-50 py-3 rounded-xl flex-row justify-center items-center border border-emerald-100">
            <Ticket size={16} color="#047857" />
            <Text className="text-emerald-700 font-bold ml-2 text-sm">Ver Detalhes</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      
      {/* Cabeçalho Fixo (Título da Página) */}
      <View className="pt-12 px-6 pb-4 bg-white">
        <View className="flex-row items-center mb-2">
          <View className="bg-emerald-50 p-2 rounded-lg mr-2">
            <Anchor size={20} color="#059669" />
          </View>
          <Text className="text-emerald-700 font-bold text-xs uppercase tracking-widest">
            Navegação Fluvial
          </Text>
        </View>
        <Text className="text-3xl font-extrabold text-gray-900">Horários & Barcos</Text>
        <Text className="text-gray-400 text-sm mt-1">
          Encontre as melhores rotas fluviais da região.
        </Text>
      </View>

      {/* Lista com Scroll */}
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#059669" />
        </View>
      ) : (
        <FlatList
          data={boats}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderBoatCard}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          
          // CABEÇALHO DA LISTA (Banner Verde Promocional)
          ListHeaderComponent={
            <View className="mb-6 mt-2">
              <View className="bg-emerald-600 p-6 rounded-3xl relative overflow-hidden mb-6">
                {/* Bolas decorativas no fundo do banner */}
                <View className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500 rounded-full opacity-50" />
                <View className="absolute -left-10 -bottom-10 w-32 h-32 bg-emerald-700 rounded-full opacity-30" />
                
                <Text className="text-white font-bold text-xl mb-1">Viaje pelo Amazonas</Text>
                <Text className="text-emerald-100 text-sm">
                  Confira as saídas diárias do Porto de Santana e Macapá.
                </Text>
              </View>
              
              <Text className="text-gray-900 font-bold text-lg mb-2">Rotas Disponíveis</Text>
            </View>
          }
          
          // Mensagem caso a lista esteja vazia
          ListEmptyComponent={
            <Text className="text-center text-gray-400 mt-10">
              Nenhum barco encontrado. Verifique sua conexão.
            </Text>
          }
        />
      )}
    </View>
  );
}