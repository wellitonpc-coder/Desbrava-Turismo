import * as React from 'react';
import { Image, View } from 'react-native';

// O componente "Avatar" é a caixa redonda principal
const Avatar = React.forwardRef<
  React.ElementRef<typeof View>,
  React.ComponentPropsWithoutRef<typeof View>
>(({ className, ...props }, ref) => (
  <View
    ref={ref}
    className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}
    {...props} style={{marginLeft:260, marginTop:-80}}
  /> 
));
Avatar.displayName = 'Avatar';

// O componente "AvatarImage" é a foto em si
const AvatarImage = React.forwardRef<
  React.ElementRef<typeof Image>,
  React.ComponentPropsWithoutRef<typeof Image>
>(({ className, ...props }, ref) => {
  // Se não tiver imagem (source vazio), retornamos null para o Fallback aparecer
  if (!props.source) return null;

  return (
    <Image
      ref={ref}
      className={`aspect-square h-full w-full z-10 ${className}`} // z-10 garante que fique por cima do fallback
      {...props}  
    />
  );
});
AvatarImage.displayName = 'AvatarImage';

// O componente "AvatarFallback" é o que aparece quando não tem foto (Iniciais)
const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof View>,
  React.ComponentPropsWithoutRef<typeof View>
>(({ className, ...props }, ref) => (
  <View
    ref={ref}
    // absolute e inset-0 garantem que ele fique "atrás" da imagem, preenchendo o círculo
    className={`absolute inset-0 flex h-full w-full items-center justify-center rounded-full bg-gray-100 ${className}`}
    {...props} 
  />
));
AvatarFallback.displayName = 'AvatarFallback';

export { Avatar, AvatarFallback, AvatarImage };

