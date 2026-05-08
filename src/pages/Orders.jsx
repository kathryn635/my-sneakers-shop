import React from 'react';
import styles from './Orders.module.scss';

function Orders() {
  const [purchases, setPurchases] = React.useState([]);

  React.useEffect(() => {
    const saved = localStorage.getItem('purchases');
    if (saved) {
      setPurchases(JSON.parse(saved));
    }
  }, []);

  const totalSpent = purchases.reduce((sum, p) => sum + p.total, 0);

  return (
    <div className="wrapper">
      <div className={styles.profileHeader}>
        <h2>Всего потрачено: {totalSpent} руб.</h2>
        <p>Куплено кроссовок: {purchases.length} шт.</p>
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>Мои заказы</h1>

        {purchases.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>У вас пока нет покупок</h2>
            <p>Купите первую пару кроссовок!</p>
          </div>
        ) : (
          purchases.map((purchase) => (
            <div key={purchase.id} className={styles.orderCard}>
              <div className={styles.orderHeader}>
                <div>
                  <h3>Заказ #{purchase.id}</h3>
                  <p>{purchase.date}</p>
                </div>
                <b>{purchase.total} руб.</b>
              </div>

              <div className={styles.orderItems}>
                {purchase.items.map((item, idx) => (
                  <div key={idx} className={styles.orderItem}>
                    <img src={item.imageUrl} alt="" />
                    <div className={styles.itemInfo}>
                      <p>{item.title}</p>
                      <b>{item.price} руб.</b>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;