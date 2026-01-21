import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
} /*No componente Button e outros, usamos uma função chamada cn() para juntar classes do Tailwind. Ela não existe nativamente.*/