// --- ARQUIVO DE DEFINIÇÃO DE TIPOS (types/index.ts) ---
// Este arquivo define o formato dos dados que seu aplicativo usa.
// Serve para o TypeScript avisar se você tentar acessar uma propriedade que não existe.

// Baseado no seu Entities/Place.json
export interface Place {
  id: string;
  name: string;
  address: string;
  description?: string;
  category: 'Natureza' | 'Balneários' | 'Turismo' | 'Hotelaria' | 'Gastronomia' | 'Cultura' | 'Geral';
  images: string[];
  rating: number;
  price?: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  amenities?: string[];
  opening_hours?: string;
  is_verified?: boolean;
}

// Baseado no seu Entities/Route.json
export interface Route {
  id: string;
  boat_name: string;
  origin: string;
  destination: string;
  departure_time: string;
  travel_duration: string;
  price: string;
  days: string[];
  image?: string;
  contact_phone?: string;
  capacity?: number;
}

// Baseado no seu Entities/Favorite.json
export interface Favorite {
  id: string;
  place_id: string;
  place_name: string;
  place_image: string;
  created_at?: string;
}