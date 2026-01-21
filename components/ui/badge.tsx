import { Text, View } from 'react-native';

export function Badge({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'outline' }) {
  const bg = variant === 'default' ? 'bg-emerald-100' : 'bg-transparent border border-gray-200';
  const text = variant === 'default' ? 'text-emerald-700' : 'text-gray-700';

  return (
    <View className={`${bg} px-2 py-1 rounded-full self-start`}>
      <Text className={`${text} text-xs font-bold`}>{children}</Text>
    </View>
  );
}