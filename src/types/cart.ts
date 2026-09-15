import type { ColorOption } from "@/types/product";

export interface CartItem {
  id: string;
  category: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
  description: string;
  color: string[];
  size: (string | number)[];
  selectedColor?: string;
  selectedSize?: string | number;
  colorOptions?: ColorOption[];
  idVariant?: string;
  stockVariant?: number;
  madeToOrder?: boolean;
  deliveryText?: string;
}

export interface CartState {
  items: CartItem[];
}


