export type ItemCategory = 'basic' | 'luxury' | 'mega';

export interface Item {
  id: string;
  name: string;
  cost: number;
  category: ItemCategory;
  iconName: string;
  trivia?: string;
}

export interface CartItem extends Item {
  quantity: number;
}
