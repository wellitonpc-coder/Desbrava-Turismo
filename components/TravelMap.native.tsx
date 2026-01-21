import React from 'react';
import { Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function TravelMap({ latitude, longitude, name, address }: any) {
  return (
    <View className="rounded-2xl overflow-hidden border border-gray-200 h-56 w-full relative">
      <MapView
        style={{ width: '100%', height: '100%' }}
        initialRegion={{
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{ latitude: latitude, longitude: longitude }}
          title={name}
          description={address}
          pinColor="#059669"
        />
      </MapView>
      
      <View className="absolute bottom-2 right-2">
        <Text className="text-[10px] bg-white/80 px-2 py-1 rounded text-gray-500">
            Navegar
        </Text>
      </View>
    </View>
  );
}