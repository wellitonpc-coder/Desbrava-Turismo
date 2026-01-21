import { MapPin } from 'lucide-react-native';
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

export default function TravelMap({ latitude, longitude, address }: any) {
  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  return (
    <View className="rounded-2xl overflow-hidden border border-gray-200 h-56 w-full bg-gray-100 items-center justify-center">
      <MapPin size={40} color="#059669" />
      <Text className="text-gray-500 mt-2 font-medium">Mapa Interativo</Text>
      <Text className="text-gray-400 text-xs text-center px-4 mb-4">
        Disponível na versão Mobile do App.
      </Text>
      
      <TouchableOpacity 
        onPress={openGoogleMaps}
        className="bg-emerald-600 px-4 py-2 rounded-lg"
      >
        <Text className="text-white font-bold text-xs">Abrir no Google Maps</Text>
      </TouchableOpacity>
    </View>
  );
}