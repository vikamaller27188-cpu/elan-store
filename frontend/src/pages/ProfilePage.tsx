import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();

  // Достаём имя из метаданных пользователя
  const fullName = user?.user_metadata?.full_name || 'Гость';
  
  // Разделяем имя на имя и фамилию
  const [firstName, ...rest] = fullName.split(' ');
  const lastName = rest.join(' ') || '';

  return (
    <>
      <h1 className="page-title">Личный кабинет</h1>
      
      <div className="profile-layout">
        {/* Левая часть - Профиль */}
        <div className="profile-card">
          <h2 className="section-title">Профиль</h2>
          
          <div className="profile-info">
            <img 
              src="/images/avatar.png" 
              alt="Аватар" 
              className="profile-avatar" 
            />
            
            <div className="profile-text">
              <p>Имя: <strong>{firstName}</strong></p>
              <p>Фамилия: <strong>{lastName}</strong></p>
              <p>Email: <strong>{user?.email}</strong></p>
            </div>
          </div>
        </div>

        {/* Правая часть - Меню */}
        <div className="profile-menu">
          <Link to="/profile/orders" className="profile-btn">История заказов</Link>
          <Link to="/profile/tracking" className="profile-btn">Отслеживание заказов</Link>
          <Link to="/profile/returns" className="profile-btn">Возвраты</Link>
          <Link to="/profile/payments" className="profile-btn">Способы оплаты</Link>
          <Link to="/profile/reviews" className="profile-btn">Мои отзывы</Link>
        </div>
      </div>
    </>
  );
}