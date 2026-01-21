import { View } from 'react-native';

export function Separator({ className }: { className?: string }) {
  return <View className={`h-[1px] w-full bg-gray-200 my-4 ${className}`} />;
}