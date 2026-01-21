import { LinearGradient } from 'expo-linear-gradient';
import { ExternalLink, MapPin, Navigation } from 'lucide-react-native';
import { Linking, Platform, Text, TouchableOpacity, View } from 'react-native';

interface PlaceMapProps {
  latitude?: number;
  longitude?: number;
  name: string;
  address?: string;
}

export default function PlaceMap({ latitude, longitude, name, address }: PlaceMapProps) {
  
  const openMaps = () => {
    if (!latitude || !longitude) return;
    
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${latitude},${longitude}`;
    const label = name;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`
    });

    if (url) Linking.openURL(url);
  };

  if (!latitude || !longitude) {
    return (
      <View className="w-full h-40 bg-gray-100 rounded-2xl items-center justify-center p-4 border-2 border-dashed border-gray-200">
        <MapPin size={32} color="#D1D5DB" />
        <Text className="text-gray-400 mt-2 text-center">Localização não disponível</Text>
      </View>
    );
  }

  return (
    <View className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100">
      {/* Visual Decorativo simulando Mapa */}
      <View className="h-48 relative">
        <LinearGradient
          colors={['#ECFDF5', '#D1FAE5']}
          className="w-full h-full items-center justify-center"
        >
          {/* Círculos pulsantes estáticos */}
          <View className="w-24 h-24 bg-emerald-200/50 rounded-full items-center justify-center">
            <View className="w-16 h-16 bg-emerald-300/50 rounded-full items-center justify-center">
              <View className="w-12 h-16 items-center justify-center shadow-lg">
                 <MapPin size={40} color="#059669" fill="#059669" />
              </View>
            </View>
          </View>
        </LinearGradient>

        <View className="absolute bottom-3 left-3 bg-black/60 px-3 py-1 rounded-lg">
           <Text className="text-white text-xs font-mono">
             Lat: {latitude.toFixed(3)} • Lng: {longitude.toFixed(3)}
           </Text>
        </View>
      </View>

      {/* Botões de Ação */}
      <View className="p-4 bg-white">
        <View className="flex-row items-start gap-3 mb-4">
          <View className="w-10 h-10 bg-emerald-100 rounded-xl items-center justify-center">
            <MapPin size={20} color="#059669" />
          </View>
          <View className="flex-1">
            <Text className="font-bold text-gray-800">{name}</Text>
            <Text className="text-gray-500 text-xs mt-1">{address}</Text>
          </View>
        </View>

        <View className="flex-row gap-3">
          <TouchableOpacity 
            onPress={openMaps}
            className="flex-1 bg-emerald-600 py-3 rounded-xl flex-row items-center justify-center gap-2 shadow-sm"
          >
            <Navigation size={18} color="white" />
            <Text className="text-white font-bold">Abrir Rotas</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={openMaps}
            className="flex-1 bg-white border border-gray-200 py-3 rounded-xl flex-row items-center justify-center gap-2"
          >
            <ExternalLink size={18} color="#374151" />
            <Text className="text-gray-700 font-bold">Ver no Mapa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}