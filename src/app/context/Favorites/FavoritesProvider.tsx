"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useState,
} from "react";

import type { Product } from "@/types/products";

interface FavoritesContextData {
  favorites: Product[];
  setFavorites: Dispatch<SetStateAction<Product[]>>;
}

export const FavoritesContext = createContext<FavoritesContextData>({
  favorites: [],
  setFavorites: () => ({} as Product[]),
});

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Product[]>([]);

  return (
    <FavoritesContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}
