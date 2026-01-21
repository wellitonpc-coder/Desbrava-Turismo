import { clsx, type ClassValue } from 'clsx';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends TouchableOpacityProps {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'icon';
  loading?: boolean;
}

export function Button({ className, variant = 'default', size = 'default', loading, children, ...props }: ButtonProps) {
  const baseStyles = "flex-row items-center justify-center rounded-xl";
  
  const variants = {
    default: "bg-emerald-600",
    outline: "border border-gray-200 bg-transparent",
    ghost: "bg-transparent",
    destructive: "bg-red-500",
  };

  const sizes = {
    default: "h-12 px-4",
    sm: "h-9 px-3",
    icon: "h-10 w-10",
  };

  const textStyles = {
    default: "text-white font-bold",
    outline: "text-gray-900 font-medium",
    ghost: "text-gray-700 font-medium",
    destructive: "text-white font-bold",
  };

  return (
    <TouchableOpacity 
      className={cn(baseStyles, variants[variant], sizes[size], props.disabled && "opacity-50", className)}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? <ActivityIndicator color={variant === 'outline' ? 'black' : 'white'} /> : (
        <Text className={cn(textStyles[variant])}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
}