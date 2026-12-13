export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  icon: string;
  tint: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
