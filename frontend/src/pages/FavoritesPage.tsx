import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';

export default function FavoritesPage() {
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || favorites.length === 0) {
      setProducts([]);
      setLoading(false);
      return;
    }
    async function fetchProducts() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .in('id', favorites);
      setProducts(data || []);
      setLoading(false);
    }
    fetchProducts();
  }, [favorites, user]);

  if (!user) return <p>Пожалуйста, войдите в аккаунт</p>;
  if (loading) return <p>Загрузка...</p>;

  return (
    <>
      <h1 className="page-title">Избранное</h1>
      <section className="favorites-section">
        <h2 className="section-title">Сохраненные товары</h2>
        {products.length === 0 ? (
          <p style={{ fontStyle: 'italic' }}>В избранном пока пусто</p>
        ) : (
          <div className="products">
            {products.map((p) => (
              <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} brand={p.brand} image={p.image} category={p.category} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}