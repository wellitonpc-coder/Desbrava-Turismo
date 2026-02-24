import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { supabase } from '@/lib/supabase';
import { Link, Stack, useFocusEffect } from 'expo-router';
import {
  BedDouble,
  Landmark,
  LayoutGrid,
  MapPin,
  PartyPopper,
  Search,
  ShoppingBag,
  Tent,
  Trees, Utensils,
  XCircle
} from 'lucide-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [places, setPlaces] = useState<any[]>([]);
  const [filteredPlaces, setFilteredPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Dados do Usuário
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [userName, setUserName] = useState('Visitante');

  // Filtros
  const [selectedCategory, setSelectedCategory] = useState('Todas'); 
  const [selectedCity, setSelectedCity] = useState('Todas');         

  const cities = ['Todas', 'Macapá', 'Santana', 'Ferreira Gomes'];
  // Adicionei 'Hospedagem' aqui para os hotéis funcionarem
  const categories = ['Todas', 'Hospedagem', 'Histórico', 'Natureza', 'Gastronomia', 'Cultura', 'Lazer', 'Compras'];

  const HEADER_IMAGE = 'https://ttdjekhnnivknsnmxvin.supabase.co/storage/v1/object/public/app-imagens/Fortaleza%20de%20Sao%20Jose/FortalezaSaoJose1.jpeg'; 

  const getCategoryIcon = (category: string, color: string) => {
    switch (category) {
      case 'Todas': return <LayoutGrid size={18} color={color} />;
      case 'Hospedagem': return <BedDouble size={18} color={color} />;
      case 'Histórico': return <Landmark size={18} color={color} />;
      case 'Natureza': return <Trees size={18} color={color} />;
      case 'Gastronomia': return <Utensils size={18} color={color} />;
      case 'Cultura': return <Tent size={18} color={color} />; 
      case 'Lazer': return <PartyPopper size={18} color={color} />;
      case 'Compras': return <ShoppingBag size={18} color={color} />;
      default: return <LayoutGrid size={18} color={color} />;
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  useFocusEffect(
    useCallback(() => {
      getUserInfo();
    }, [])
  );

  async function getUserInfo() {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      const { data } = await supabase
        .from('profiles')
        .select('full_name, avatar_url')
        .eq('id', session.user.id)
        .single();

      if (data) {
        setUserName(data.full_name || 'Viajante');
        setUserAvatar(data.avatar_url);
      }
    }
  }

  async function fetchPlaces() {
    const { data } = await supabase.from('places').select('*');
    if (data) {
      setPlaces(data);
      setFilteredPlaces(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    let result = places;
    if (selectedCity !== 'Todas') result = result.filter(p => p.city === selectedCity);
    if (selectedCategory !== 'Todas') result = result.filter(p => p.category === selectedCategory);
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(lower) || p.description.toLowerCase().includes(lower));
    }
    setFilteredPlaces(result);
  }, [search, selectedCity, selectedCategory, places]);

  const renderPlaceCard = ({ item }: { item: any }) => (
    <Link href={`/place-details?id=${item.id}`} asChild>
      <TouchableOpacity className="mb-6 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden active:opacity-90">
        <View className="h-48 w-full relative">
          <Image source={{ uri: item.image_url }} className="w-full h-full" resizeMode="cover"/>
          <View className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm">
            <Text className="text-xs font-bold text-emerald-800">⭐ {item.rating}</Text>
          </View>
          <View className="absolute bottom-3 left-3 bg-black/60 px-2 py-1 rounded-md flex-row items-center">
             <MapPin size={10} color="white" />
             <Text className="text-white text-[10px] ml-1 font-bold">{item.city}</Text>
          </View>
        </View>
        <View className="p-4">
          <View className="flex-row justify-between items-center mb-1">
             <View className="flex-row items-center bg-emerald-50 px-2 py-1 rounded-md">
                {getCategoryIcon(item.category, '#059669')}
                <Text className="text-xs font-bold text-emerald-700 uppercase tracking-wider ml-1">{item.category}</Text>
             </View>
             <Text className="text-xs text-gray-400 font-medium">{item.price}</Text>
          </View>
          <Text className="text-lg font-bold text-gray-900 mb-1 leading-tight mt-2">{item.name}</Text>
          <Text className="text-gray-500 text-sm" numberOfLines={1}>{item.address}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* HEADER */}
      <View className="bg-white pb-4 shadow-sm z-10 rounded-b-[40px] overflow-visible">
        <View className="h-64 w-full relative">
          <Image source={{ uri: HEADER_IMAGE }} className="w-full h-full rounded-b-[40px]" resizeMode="cover" />
          <View className="absolute inset-0 bg-black/30 rounded-b-[40px]" />
          
          <View className="absolute bottom-14 left-6 pr-20">
            <Text className="text-emerald-100 font-bold text-xs uppercase tracking-widest mb-1 shadow-sm">Bem-vindo ao Amapá</Text>
            <Text className="text-3xl font-extrabold text-white leading-tight" style={{ textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: {width: 1, height: 1}, textShadowRadius: 4 }}>
              Olá, {userName.split(' ')[0]}!
            </Text>
          </View>

          {/* AVATAR */}
          <View className="absolute top-24 right-6">
            <Link href="/profile" asChild>
              <TouchableOpacity className="relative shadow-2xl shadow-black">
                <View className="">   {/* Linha*/}
                  <Avatar className="w-16 h-16"> 
                      <AvatarImage source={{ uri: 'https://ttdjekhnnivknsnmxvin.supabase.co/storage/v1/object/public/app-imagens/icon.png' }} />
                      <AvatarFallback className="bg-white/20 backdrop-blur-md">
                        <Text className="text-white font-bold text-xl">{userName.substring(0, 2).toUpperCase()}</Text>
                      </AvatarFallback>
                  </Avatar>
                </View>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* BUSCA */}
        <View className="px-6 -mt-8">
          <View className="flex-row items-center bg-white rounded-2xl px-5 py-4 shadow-lg shadow-gray-200/50 border border-gray-100">
            <Search size={22} color="#059669" />
            <TextInput 
              placeholder="Para onde vamos hoje?" 
              className="flex-1 ml-3 text-base text-gray-900 font-medium"
              placeholderTextColor="#9CA3AF"
              value={search} onChangeText={setSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}><XCircle size={20} color="#9CA3AF" /></TouchableOpacity>
            )}
          </View>
        </View>

        {/* FILTROS */}
        <View className="mt-8 pl-6">
           <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row pr-6">
            {cities.map((city) => (
              <TouchableOpacity key={city} onPress={() => setSelectedCity(city)}
                className={`mr-3 px-6 py-2.5 rounded-full border shadow-sm active:scale-95 transition-all ${selectedCity === city ? 'bg-emerald-600 border-emerald-600' : 'bg-white border-gray-200'}`}>
                <Text className={`text-sm font-bold ${selectedCity === city ? 'text-white' : 'text-gray-600'}`}>{city === 'Todas' ? 'Todas as Cidades' : city}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View className="mt-6 pl-6 pb-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row pr-6">
            {categories.map((cat) => (
              <TouchableOpacity key={cat} onPress={() => setSelectedCategory(cat)}
                className={`mr-3 px-4 py-2.5 rounded-xl flex-row items-center border active:bg-gray-50 ${selectedCategory === cat ? 'bg-emerald-50 border-emerald-200' : 'bg-transparent border-transparent'}`}>
                {getCategoryIcon(cat, selectedCategory === cat ? '#059669' : '#9CA3AF')}
                <Text className={`ml-2 text-sm font-bold ${selectedCategory === cat ? 'text-emerald-700' : 'text-gray-400'}`}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      {/* LISTA DE LUGARES */}
      {loading ? (
        <View className="flex-1 justify-center items-center"><ActivityIndicator size="large" color="#059669" /></View>
      ) : (
        <FlatList
          data={filteredPlaces}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderPlaceCard}
          contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<View className="items-center mt-10"><Text className="text-gray-400">Nenhum resultado encontrado.</Text></View>}
        />
      )}
    </View>
  );
}