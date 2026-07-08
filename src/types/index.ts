export type Category = 'Bulbs' | 'Smart Strips' | 'Architectural';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
