import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';

export default function TrackingPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    
    async function fetchOrders() {
      // Берем только активные заказы (не Доставлен и не Отменен)
      const { data } = await supabase
        .from('orders')
        .select('*, order_items(*, products(name, image))')
        .eq('user_id', user!.id)
        .in('status', ['Новый', 'В доставке'])
        .order('created_at', { ascending: false });
      
      setOrders(data || []);
      setLoading(false);
    }
    fetchOrders();
  }, [user]);

  if (!user) return <p>Пожалуйста, войдите в аккаунт</p>;
  if (loading) return <p>Загрузка...</p>;

  return (
    <>
      <h1 className="page-title">Отслеживание заказов</h1>
      
      <div className="orders-list">
        {orders.length === 0 ? (
          <p style={{ fontStyle: 'italic' }}>У вас нет активных заказов в данный момент.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Ваш заказ</h3>
                <span className={`order-status ${order.status === 'Новый' ? 'status-new' : 'status-delivery'}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-info">
                <p><strong>Дата:</strong> {new Date(order.created_at).toLocaleDateString('ru-RU')}</p>
                <p><strong>Адрес:</strong> {order.delivery_address}</p>
              </div>

              {/* Здесь можно добавить полосу прогресса (шаги доставки) */}
              <div className="order-progress">
                <div className="progress-step active">Оформлен</div>
                <div className="progress-step active">Собран</div>
                <div className="progress-step">В пути</div>
                <div className="progress-step">Доставлен</div>
              </div>

              <div className="order-items">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="order-item">
                    <img src={item.products.image} alt={item.products.name} className="order-item-img" />
                    <p>{item.products.name}</p>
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