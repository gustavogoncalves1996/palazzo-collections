import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Property {
  id: string;
  title: string;
  location: string;
  type: string;
  price: string;
  description: string;
  image_url: string;
  featured: boolean;
  created_at: string;
  gallery_images?: string[];
  bedrooms?: number;
  bathrooms?: number;
  garage_spaces?: number;
  area_sqm?: number;
  extended_description?: string;
  latitude?: number;
  longitude?: number;
  num_floors?: number;
  construction_year?: number;
  construction_material?: string;
  windows_type?: string;
  heating_type?: string;
  energy_certificate?: string;
  security_features?: string[];
  land_area_sqm?: number;
  surroundings?: string[];
  vegetation_types?: string[];
  access_type?: string;
  property_typology?: string;
  property_status?: string;
  new_construction?: boolean;
  available_from?: string;
  advertiser_type?: string;
  additional_expenses?: string;
  heating_system?: string;
  additional_features?: string[];
}

export interface Review {
  id: string;
  client_name: string;
  content: string;
  rating: number;
  created_at: string;
}
