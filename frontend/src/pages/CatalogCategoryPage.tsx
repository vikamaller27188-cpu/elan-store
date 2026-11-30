import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { supabase } from '../lib/supabaseClient';

export default function CatalogCategoryPage() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('Товары');

  useEffect(() => {
    async function fetchProducts() {
      let query = supabase.from('products').select('*');
      let pageTitle = 'Товары';

      // 1. Коллекции
      const collections = ['summer', 'autumn', 'winter', 'spring'];
      // 2. События
      const events = ['birthday', 'photoshoot'];
      // 3. Категории
      const categories = ['dresses', 'shoes', 'bags', 'lingerie'];

      if (collections.includes(categoryId || '')) {
        query = query.eq('collection', categoryId);
        const titles: Record<string, string> = {
          summer: 'Летняя коллекция',
          autumn: 'Осенняя коллекция',
          winter: 'Зимняя коллекция',
          spring: 'Весенняя коллекция',
        };
        pageTitle = titles[categoryId || ''] || 'Коллекция';
      } 
      else if (events.includes(categoryId || '')) {
        query = query.eq('event', categoryId);
        const titles: Record<string, string> = {
          birthday: 'Для дня рождения',
          photoshoot: 'Для фотосессии',
        };
        pageTitle = titles[categoryId || ''] || 'Событие';
      }
      else if (categories.includes(categoryId || '')) {
        // Используем поле subcategory, чтобы точно разделить платья, бельё, обувь и сумки
        const catMap: Record<string, string> = {
          dresses: 'dress',
          lingerie: 'lingerie',
          shoes: 'shoes',
          bags: 'bag',
        };
        query = query.eq('subcategory', catMap[categoryId || '']);
        const titles: Record<string, string> = {
          dresses: 'Платья',
          lingerie: 'Бельё',
          shoes: 'Обувь',
          bags: 'Аксессуары',
        };
        pageTitle = titles[categoryId || ''] || 'Категория';
      }

      const { data, error } = await query;
      
      if (error) {
        console.error('Ошибка загрузки:', error);
      } else {
        setProducts(data || []);
      }
      setTitle(pageTitle);
      setLoading(false);
    }
    fetchProducts();
  }, [categoryId]);

  return (
    <>
      <Link to="/catalog" className="back-link">← Назад в каталог</Link>
      <h1 className="page-title">{title}</h1>

      {loading ? (
        <p>Загрузка...</p>
      ) : products.length === 0 ? (
        <p style={{ fontStyle: 'italic' }}>Товаров в этой категории пока нет.</p>
      ) : (
        <div className="products">
          {products.map((p) => (
            <ProductCard 
              key={p.id} 
              id={p.id} 
              name={p.name} 
              price={p.price} 
              brand={p.brand} 
              image={p.image} 
              category={p.category} 
            />
          ))}
        </div>
      )}
    </>
  );
}