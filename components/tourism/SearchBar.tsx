import { Search, X } from 'lucide-react-native';
import { TextInput, TouchableOpacity, View } from 'react-native';

export default function SearchBar({ value, onChange, placeholder }: any) {
  return (
    <View className="relative">
      <View className="flex-row items-center bg-white rounded-2xl px-4 h-12 shadow-sm border border-gray-100">
        <Search size={20} color="#9CA3AF" />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder || "Buscar..."}
          placeholderTextColor="#9CA3AF"
          className="flex-1 ml-3 text-gray-800 h-full"
        />
        {value.length > 0 && (
          <TouchableOpacity onPress={() => onChange('')}>
            <X size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}