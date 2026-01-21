import { AlertTriangle } from 'lucide-react-native'; // Usando ícone do Lucide
import { Text, View } from 'react-native';

export default function UserNotRegisteredError() {
  return (
    <View className="flex-1 bg-gray-50 items-center justify-center p-6">
      <View className="w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100 items-center">
        <View className="w-16 h-16 bg-orange-100 rounded-full items-center justify-center mb-6">
          <AlertTriangle size={32} color="#EA580C" />
        </View>
        
        <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
          Acesso Restrito
        </Text>
        
        <Text className="text-gray-500 text-center mb-6 leading-6">
          Você não tem permissão para usar este aplicativo. Entre em contato com o administrador para solicitar acesso.
        </Text>
        
        <View className="w-full bg-gray-50 p-4 rounded-xl">
          <Text className="text-xs text-gray-500 font-medium mb-2">Sugestões:</Text>
          <Text className="text-xs text-gray-400 mb-1">• Verifique se está logado na conta correta</Text>
          <Text className="text-xs text-gray-400">• Fale com o suporte</Text>
        </View>
      </View>
    </View>
  );
}