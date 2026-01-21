import { TextInput, TextInputProps, View } from 'react-native';

export function Input({ className, ...props }: TextInputProps) {
  return (
    <View className="w-full">
      <TextInput
        className={`w-full h-12 px-4 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 ${className}`}
        placeholderTextColor="#9CA3AF"
        {...props}
      />
    </View>
  );
}