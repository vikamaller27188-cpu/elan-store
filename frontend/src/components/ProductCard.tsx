import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

interface ProductCardProps {
  id?: number;
  name: string;
  price: number;
  image: string;
  brand: string;
  category?: string;
}

export default function ProductCard({ 
  id = 1, 
  name, 
  price, 
  image, 
  brand,
  category = 'clothing' 
}: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const [showToast, setShowToast] = useState(false);

  // Проверяем, находится ли товар в избранном
  const isFav = isFavorite(id);

  // Обработчик клика по сердечку
  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault(); // Останавливаем переход на страницу товара
    e.stopPropagation(); // Останавливаем всплытие события
    
    if (isFav) {
      await removeFromFavorites(id);
    } else {
      await addToFavorites(id);
    }
  };

  // Обработчик добавления в корзину
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const defaultSize = category === 'accessories' ? 'One size' : 'M';
    
    addToCart({
      id,
      brand,
      name,
      price,
      image,
      size: defaultSize,
    });
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <Link to={`/product/${id}`} className="card" style={{ position: 'relative' }}>
      {/* Кнопка избранного (сердечко) */}
      <button 
        className="fav-btn" 
        onClick={handleFavoriteClick}
        aria-label={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
      >
        {isFav ? '❤️' : '♡'}
      </button>

      <img src={image} alt={name} />
      <p className="brand">{brand}</p>
      <p className="name">{name}</p>
      <p className="price">{price.toLocaleString('ru-RU')} ₽</p>
      
      <button 
        className="btn-card-add" 
        onClick={handleAddToCart}
      >
        В корзину
      </button>

      {/* Красивое всплывающее уведомление */}
      {showToast && (
        <div className="custom-toast">
          <p>Товар добавлен в корзину!</p>
        </div>
      )}
    </Link>
  );
}