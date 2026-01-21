import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Heart, MapPin, Star } from 'lucide-react-native';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function PlaceCard({ place, onFavorite, isFavorite }: any) {
  const router = useRouter();
  const mainImage = place.images?.[0] || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800';

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={() => router.push({ pathname: "/place-details" as any, params: { id: place.id } })}
      className="bg-white rounded-3xl mb-2 shadow-sm border border-gray-100 overflow-hidden"
    >
      <View className="h-52 relative">
        <Image 
          source={{ uri: mainImage }} 
          className="w-full h-full"
          resizeMode="cover"
        />
        {/* Sombra suave na parte inferior da imagem para ler o texto se tivesse */}
        <LinearGradient
           colors={['transparent', 'rgba(0,0,0,0.3)']}
           className="absolute inset-0"
        />
        
        {/* Etiqueta de Categoria (Superior Esquerdo) */}
        <View className="absolute top-4 left-4 bg-emerald-600/90 px-3 py-1.5 rounded-full backdrop-blur-sm">
          <Text className="text-white text-xs font-bold uppercase">{place.category}</Text>
        </View>

        {/* Etiqueta de Preço (Inferior Direito) */}
        <View className="absolute bottom-4 right-4 bg-white/95 px-3 py-1.5 rounded-full shadow-sm">
          <Text className="text-emerald-700 text-xs font-bold">{place.price || 'Grátis'}</Text>
        </View>
      </View>
      
      <View className="p-5">
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-xl font-bold text-gray-900 flex-1 mr-2 leading-tight">
            {place.name}
          </Text>
          <TouchableOpacity 
            onPress={(e) => {
              e.stopPropagation(); // Evita abrir o detalhe ao clicar no coração
              onFavorite?.(place);
            }}
            className="p-2 -mt-2 -mr-2"
          >
             <Heart 
               size={24} 
               color={isFavorite ? "#EF4444" : "#D1D5DB"} 
               fill={isFavorite ? "#EF4444" : "transparent"} 
             />
          </TouchableOpacity>
        </View>
        
        <View className="flex-row items-center mb-4">
          <MapPin size={16} color="#10B981" />
          <Text className="text-gray-500 text-sm ml-1.5 flex-1" numberOfLines={1}>
            {place.address || 'Localização não informada'}
          </Text>
        </View>
        
        {/* Linha Divisória */}
        <View className="h-[1px] bg-gray-100 mb-4" />

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center bg-amber-50 px-2.5 py-1 rounded-lg">
            <Star size={14} color="#F59E0B" fill="#F59E0B" />
            <Text className="text-sm font-bold text-gray-800 ml-1.5">
               {place.rating ? place.rating.toFixed(1) : '4.8'}
            </Text>
          </View>
          
          <View className="flex-row gap-2">
             {place.amenities?.slice(0, 3).map((item: string, idx: number) => (
               <Text key={idx} className="text-[10px] bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                 {item}
               </Text>
             ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}