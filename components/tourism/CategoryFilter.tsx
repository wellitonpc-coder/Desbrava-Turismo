import { Camera, Hotel, Landmark, LayoutGrid, Trees, UtensilsCrossed, Waves } from 'lucide-react-native';
import React from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';

const categories = [
  { id: 'Todos', label: 'Todos', icon: LayoutGrid },
  { id: 'Natureza', label: 'Natureza', icon: Trees },
  { id: 'Balneários', label: 'Balneários', icon: Waves },
  { id: 'Turismo', label: 'Turismo', icon: Camera },
  { id: 'Hotelaria', label: 'Hotelaria', icon: Hotel },
  { id: 'Gastronomia', label: 'Gastronomia', icon: UtensilsCrossed },
  { id: 'Cultura', label: 'Cultura', icon: Landmark },
];

export default function CategoryFilter({ activeCategory, onCategoryChange }: any) {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
    >
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = activeCategory === cat.id;
        
        return (
          <TouchableOpacity
            key={cat.id}
            onPress={() => onCategoryChange(cat.id)}
            className={`flex-row items-center px-5 py-3 rounded-full border transition-all ${
              isActive 
                ? 'bg-emerald-600 border-emerald-600 shadow-sm' 
                : 'bg-white border-gray-200'
            }`}
          >
            <Icon size={18} color={isActive ? 'white' : '#4B5563'} />
            <Text className={`ml-2 text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-600'}`}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}