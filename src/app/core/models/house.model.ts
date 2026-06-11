import { User } from './user.model';

export interface HouseImage {
  id: number;
  image: string;
}

export interface House {
  id: number;
  owner: User;
  title: string;
  description: string;
  price: string;
  city: string;
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  area_sqm: string;
  status: 'sale' | 'rent' | 'sold';
  latitude: number;
  longitude: number;
  images: HouseImage[];
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface HouseFilters {
  page?: number;
  search?: string;
  city?: string;
  neighborhood?: string;
  status?: string;
  bedrooms?: number;
  bathrooms?: number;
  price__lte?: number;
  price__gte?: number;
}
