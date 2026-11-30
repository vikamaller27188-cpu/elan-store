import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    
    async function fetchOrders() {
      const { data } = await supabase
        .from('orders')
        .select('*, order_items(*, products(name, image))')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });
      
      setOrders(data || []);
      setLoading(false);
    }
    fetchOrders();
  }, [user]);

  if (!user) return <p>Пожалуйста, войдите в аккаунт</p>;
  if (loading) return <p>Загрузка заказов...</p>;

  return (
    <>
      <h1 className="page-title">История заказов</h1>
      
      <div className="orders-list">
        {orders.length === 0 ? (
          <p style={{ fontStyle: 'italic' }}>У вас пока нет заказов.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              {/* Заголовок заказа */}
              <div className="order-header">
                <h3>Ваш заказ</h3>
                <span className={`order-status ${order.status === 'Новый' ? 'status-new' : ''}`}>
                  {order.status}
                </span>
              </div>

              {/* Информация о заказе */}
              <div className="order-info">
                <p><strong>Дата:</strong> {new Date(order.created_at).toLocaleDateString('ru-RU')}</p>
                <p><strong>Сумма:</strong> {order.total_price.toLocaleString('ru-RU')} ₽</p>
                <p><strong>Адрес:</strong> {order.delivery_address}</p>
              </div>

              {/* Список товаров */}
              <div className="order-items">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="order-item">
                    <img 
                      src={item.products.image} 
                      alt={item.products.name} 
                      className="order-item-img"
                    />
                    <p>{item.products.name}</p>
                    <p className="order-item-size">Размер: {item.size}</p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}