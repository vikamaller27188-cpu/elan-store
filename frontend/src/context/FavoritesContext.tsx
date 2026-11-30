import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './AuthContext';

interface FavoritesContextType {
  favorites: number[]; // массив ID товаров
  addToFavorites: (productId: number) => Promise<void>;
  removeFromFavorites: (productId: number) => Promise<void>;
  isFavorite: (productId: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      return;
    }
    async function fetchFavorites() {
      const { data } = await supabase
        .from('favorites')
        .select('product_id')
        .eq('user_id', user!.id);
      setFavorites(data?.map((f) => f.product_id) || []);
    }
    fetchFavorites();
  }, [user]);

  const addToFavorites = async (productId: number) => {
    if (!user) return;
    await supabase.from('favorites').insert({ user_id: user.id, product_id: productId });
    setFavorites((prev) => [...prev, productId]);
  };

  const removeFromFavorites = async (productId: number) => {
    if (!user) return;
    await supabase.from('favorites').delete().eq('user_id', user.id).eq('product_id', productId);
    setFavorites((prev) => prev.filter((id) => id !== productId));
  };

  const isFavorite = (productId: number) => favorites.includes(productId);

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites должен использоваться внутри FavoritesProvider');
  return context;
}