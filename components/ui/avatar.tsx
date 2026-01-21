// --- COMPONENTE DE AVATAR (components/ui/Avatar.tsx) ---
// Substitui o componente Avatar do Shadcn.
// Exibe uma imagem redonda ou uma sigla (Fallback) se a imagem falhar.

import { Image, Text, View } from 'react-native';

interface AvatarProps {
  uri?: string;       // Link da imagem
  fallback: string;   // Texto para mostrar se não tiver imagem (Ex: "WL")
  size?: number;      // Tamanho em pixels
  className?: string; // Classes extras do Tailwind
}

export function Avatar({ uri, fallback, size = 40, className }: AvatarProps) {
  return (
    <View 
      className={`rounded-full overflow-hidden bg-gray-200 justify-center items-center border border-white/30 ${className}`}
      style={{ width: size, height: size }}
    >
      {uri ? (
        <Image 
          source={{ uri }} 
          className="w-full h-full"
          resizeMode="cover"
        />
      ) : (
        <Text className="text-gray-500 font-bold text-sm">
          {fallback}
        </Text>
      )}
    </View>
  );
}