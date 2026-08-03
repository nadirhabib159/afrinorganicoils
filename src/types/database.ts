export interface Category {
  id: string;
  parent_id?: string | null;
  name_en: string;
  name_ur: string;
  slug_en: string;
  slug_ur: string;
  description_en?: string;
  description_ur?: string;
  image_url?: string;
  icon?: string;
  display_order: number;
  active: boolean;
  product_count_display: number;
  created_at: string;
  updated_at: string;
}

export interface ProductVariant {
  id?: string;
  size: string; // e.g. 30ml, 50ml, 100ml, 250ml, 500ml, 1 Liter
  price: number;
  sale_price?: number | null;
  sku?: string;
  stock_quantity: number;
  status: 'in_stock' | 'out_of_stock';
}

export interface Product {
  id: string;
  sku?: string;
  type?: 'simple' | 'variable' | 'book' | 'digital' | string;
  status?: 'published' | 'draft' | 'archived' | 'in_stock' | 'out_of_stock' | string;
  name_en: string;
  name_ur?: string;
  slug_en?: string;
  slug_ur?: string;
  category_id?: string;
  category_slug?: string;
  short_description_en?: string;
  short_description_ur?: string;
  full_description_en?: string;
  full_description_ur?: string;
  description_en?: string;
  description_ur?: string;
  benefits_en?: string;
  benefits_ur?: string;
  usage_instructions_en?: string;
  usage_instructions_ur?: string;
  usage_en?: string;
  usage_ur?: string;
  ingredients_en?: string;
  ingredients_ur?: string;
  ingredients_text_en?: string;
  ingredients_text_ur?: string;
  regular_price: number;
  sale_price?: number | null;
  price?: number;
  currency?: string;
  stock_quantity?: number;
  stock_status?: 'instock' | 'outofstock' | 'in_stock' | 'out_of_stock' | string;
  manage_stock?: boolean;
  low_stock_threshold?: number;
  is_featured?: boolean;
  is_best_seller?: boolean;
  is_bestseller?: boolean;
  is_new_arrival?: boolean;
  is_hot?: boolean;
  image_url: string;
  images?: string[];
  gallery_urls?: string[];
  variants?: ProductVariant[];
  rating_avg?: number;
  rating_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  variant_id?: string;
  selected_size?: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  selected_price: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id?: string;
  customer_email: string;
  customer_phone: string;
  customer_name: string;
  locale: 'en' | 'ur';
  status: 'pending' | 'confirmed' | 'processing' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  payment_status: 'unpaid' | 'pending' | 'paid' | 'refunded' | 'failed';
  currency: string;
  subtotal: number;
  discount_total: number;
  shipping_total: number;
  tax_total: number;
  grand_total: number;
  coupon_code?: string;
  shipping_method: string;
  payment_method: 'cod' | 'bank_transfer' | 'online';
  shipping_address: any;
  customer_note?: string;
  admin_note?: string;
  order_items?: any[];
  placed_at?: string;
  created_at?: string;
}

export interface Practitioner {
  id: string;
  name_en: string;
  name_ur: string;
  qualifications_en?: string;
  qualifications_ur?: string;
  bio_en?: string;
  bio_ur?: string;
  image_url?: string;
  fee: number;
  availability_en?: string;
  availability_ur?: string;
  display_order: number;
  active: boolean;
}

export interface FAQ {
  id: string;
  category: string;
  question_en: string;
  question_ur: string;
  answer_en: string;
  answer_ur: string;
  display_order: number;
  active: boolean;
}

export interface BlogPost {
  id: string;
  title_en: string;
  title_ur: string;
  slug_en: string;
  slug_ur: string;
  excerpt_en?: string;
  excerpt_ur?: string;
  content_en?: string;
  content_ur?: string;
  image_url?: string;
  author: string;
  category: string;
  published_at: string;
}

export interface Book {
  id: string;
  title_en: string;
  title_ur: string;
  slug_en: string;
  slug_ur: string;
  author_en: string;
  author_ur: string;
  price: number;
  sale_price?: number | null;
  image_url?: string;
  format: string;
  description_en?: string;
  description_ur?: string;
  highlights_en?: string;
  highlights_ur?: string;
  delivery_notes_en?: string;
  delivery_notes_ur?: string;
  download_url?: string;
}
