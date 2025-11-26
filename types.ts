export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  categoryId: string; // ID of the parent category
  subcategoryId?: string;
  category: string; // Display name
  description: string;
  fandom: string;
  isLimited: boolean;
  editionSize?: number;
  releaseDate?: string; // ISO date
  features: string[];
}

export interface SubCategory {
  id: string;
  name: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  subcategories: SubCategory[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CollectionItem {
  id: string;
  productId: string;
  acquiredDate: string;
  displayNote?: string;
  product: Product;
}

export interface User {
  id: string;
  name: string;
  points: number;
  rank: 'Rookie Collector' | 'Lore Master' | 'Vault Owner';
}

export interface Drop {
  id: string;
  title: string;
  productName: string;
  releaseDate: string; // ISO String
  image: string;
}

export enum CollectionViewMode {
  GRID = 'GRID',
  SHELF = 'SHELF'
}