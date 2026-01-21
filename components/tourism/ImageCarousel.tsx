import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Dimensions, FlatList, Image, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function ImageCarousel({ images }: { images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const data = images?.length > 0 ? images : ['https://via.placeholder.com/400'];

  return (
    <View className="relative h-72 w-full">
      <FlatList
        data={data}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(ev) => {
          const index = Math.round(ev.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Image 
            source={{ uri: item }} 
            style={{ width: width, height: '100%' }} 
            resizeMode="cover"
          />
        )}
      />
      
      <LinearGradient 
        colors={['transparent', 'rgba(0,0,0,0.5)']} 
        className="absolute bottom-0 w-full h-20" 
      />

      {/* Indicador de Páginas (Bolinhas) */}
      <View className="absolute bottom-4 left-0 right-0 flex-row justify-center gap-2">
        {data.map((_, idx) => (
          <View 
            key={idx} 
            className={`h-2 rounded-full transition-all ${idx === activeIndex ? 'bg-white w-6' : 'bg-white/50 w-2'}`} 
          />
        ))}
      </View>
    </View>
  );
}