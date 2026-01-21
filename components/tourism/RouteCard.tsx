import { Phone, Ship, Users } from 'lucide-react-native';
import { Image, Linking, Text, TouchableOpacity, View } from 'react-native';

export default function RouteCard({ route }: { route: any }) {
  
  const handleWhatsApp = () => {
    if (!route.contact_phone) return;
    const message = `Olá! Gostaria de saber sobre passagens no ${route.boat_name}. Vi pelo App Desbrava.`;
    const url = `whatsapp://send?phone=${route.contact_phone}&text=${encodeURIComponent(message)}`;
    Linking.openURL(url).catch(() => Linking.openURL(`tel:${route.contact_phone}`));
  };

  return (
    <View className="bg-white rounded-2xl shadow-sm mb-5 overflow-hidden border border-gray-100">
      {/* Imagem do Barco */}
      <View className="h-40 relative">
        <Image 
          source={{ uri: route.image || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800' }} 
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-black/30" />
        <View className="absolute bottom-3 left-4 right-4 flex-row items-end justify-between">
          <Text className="text-white font-bold text-lg flex-1 mr-2">{route.boat_name}</Text>
          <Text className="text-emerald-300 font-bold text-lg">{route.price || 'Consultar'}</Text>
        </View>
      </View>

      <View className="p-4">
        {/* Info da Rota */}
        <View className="flex-row items-center justify-between bg-gray-50 rounded-xl p-3 mb-4">
          <View className="items-center flex-1">
            <Text className="text-[10px] text-gray-400 font-bold uppercase">Saída</Text>
            <Text className="text-gray-800 font-semibold text-center">{route.origin}</Text>
            <Text className="text-emerald-600 font-bold text-xs">{route.departure_time}</Text>
          </View>
          
          <View className="items-center px-2">
             <Ship size={20} color="#10B981" />
             <View className="w-12 h-[1px] bg-emerald-200 my-1" />
             <Text className="text-[10px] text-gray-400">{route.travel_duration}</Text>
          </View>
          
          <View className="items-center flex-1">
            <Text className="text-[10px] text-gray-400 font-bold uppercase">Destino</Text>
            <Text className="text-gray-800 font-semibold text-center">{route.destination}</Text>
          </View>
        </View>

        {/* Dias e Capacidade */}
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-1">
            <Text className="text-[10px] text-gray-400 font-bold uppercase mb-1">Dias de Saída</Text>
            <View className="flex-row flex-wrap gap-1">
              {route.days?.map((day: string, idx: number) => (
                <View key={idx} className="bg-emerald-50 px-2 py-1 rounded-md">
                   <Text className="text-[10px] text-emerald-700 font-medium">{day}</Text>
                </View>
              ))}
            </View>
          </View>
          
          {route.capacity && (
            <View className="flex-row items-center gap-1">
              <Users size={14} color="#6B7280" />
              <Text className="text-xs text-gray-500">{route.capacity} lugs.</Text>
            </View>
          )}
        </View>

        <TouchableOpacity 
          onPress={handleWhatsApp}
          className="w-full bg-[#25D366] py-3 rounded-xl flex-row items-center justify-center gap-2"
        >
          <Phone size={18} color="white" />
          <Text className="text-white font-bold">Reservar via WhatsApp</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}