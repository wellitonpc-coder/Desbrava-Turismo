// --- COMPONENTE SKELETON (components/ui/Skeleton.tsx) ---
// Cria uma caixa cinza com animação de pulso para indicar carregamento.

import { useEffect, useRef } from 'react';
import { Animated, ViewProps } from 'react-native';

export function Skeleton({ className, style, ...props }: ViewProps) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Cria um loop de animação: Opacidade vai de 0.3 a 0.7 e volta
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      className={`bg-gray-200 rounded-lg ${className}`}
      style={[{ opacity }, style]}
      {...props}
    />
  );
}