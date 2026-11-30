import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { supabase } from '../lib/supabaseClient';

export default function DesignerPage() {
  const { id } = useParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Словарь с информацией о брендах (ключи ДОЛЖНЫ совпадать с id из URL)
  const brandsInfo: Record<string, any> = {
    versace: {
      name: 'VERSACE',
      description: 'Итальянский дом моды, основанный Джанни Версаче в 1978 году. Бренд известен своими яркими принтами, смелыми решениями и роскошью. Символ бренда — голова Медузы, олицетворяющая силу и красоту.',
    },
    ysl: {
      name: 'SAINT LAURENT',
      description: 'Французский дом моды, основанный Ивом Сен-Лораном в 1961 году. Бренд стал символом элегантности и парижского шика.',
    },
    lv: {
      name: 'LOUIS VUITTON',
      description: 'Французский дом моды, основанный в 1854 году. Начинался как мастерская по изготовлению дорожных чемоданов, а сегодня это один из самых узнаваемых люксовых брендов в мире.',
    },
    vivienne: {
      name: 'VIVIENNE WESTWOOD',
      description: 'Британский бренд, основанный Вивьен Вествуд. Известен своим бунтарским духом, панк-эстетикой и нестандартным подходом к моде.',
    },
    chanel: {
      name: 'CHANEL',
      description: 'Французский дом моды, основанный Коко Шанель в 1910 году. Шанель произвела революцию в женской моде, предложив удобную и элегантную одежду.',
    },
    jimmy: {
      name: 'JIMMY CHOO',
      description: 'Британский бренд обуви и аксессуаров, основанный Джимми Чу. Славится элегантными туфлями, которые выбирают звезды на красные дорожки.',
    },
    miumiu: {
      name: 'MIU MIU',
      description: 'Итальянский бренд, основанный Миуччей Прадой. Молодежная и игривая линейка Prada, сочетающая в себе женственность и современный дизайн.',
    },
    ck: {
      name: 'CALVIN KLEIN',
      description: 'Американский дом моды, основанный Кельвином Кляйном. Известен своим минимализмом, чистыми линиями и культовым нижним бельем.',
    },
  };

  // Ищем бренд в словаре по id из адресной строки
  const brand = brandsInfo[id || ''] || { name: 'Бренд', description: 'Информация о бренде скоро появится.' };

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .ilike('brand', `%${brand.name}%`);

      if (!error) {
        setProducts(data || []);
      }
      setLoading(false);
    }
    fetchProducts();
  }, [brand.name]);

  return (
    <>
      <Link to="/designers" className="back-link">← Назад к дизайнерам</Link>
      
      <h1 className="page-title">{brand.name}</h1>
      
      <section className="brand-info">
        <p>{brand.description}</p>
      </section>

      <section className="brand-products">
        <h2 className="section-title">Товары бренда</h2>
        
        {loading ? (
          <p>Загрузка...</p>
        ) : products.length > 0 ? (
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
        ) : (
          <p style={{ fontStyle: 'italic' }}>Товары этого бренда скоро появятся.</p>
        )}
      </section>
    </>
  );
}