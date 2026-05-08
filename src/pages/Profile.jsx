    import React from 'react';
    import Header from '../components/Header';
    import { useCart } from '../hooks/useCart';

    function Profile() {
    const { cartItems } = useCart();
    
    // История покупок (сохраняется в localStorage)
    const [purchaseHistory, setPurchaseHistory] = React.useState([]);

    React.useEffect(() => {
        // Загружаем историю покупок
        const saved = localStorage.getItem('purchaseHistory');
        if (saved) {
        setPurchaseHistory(JSON.parse(saved));
        }
    }, []);

    // Функция для оформления покупки
    const completePurchase = () => {
        if (cartItems.length === 0) {
        alert('Корзина пуста!');
        return;
        }

        const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: [...cartItems],
        total: cartItems.reduce((sum, item) => sum + item.price, 0)
        };

        const updatedHistory = [...purchaseHistory, newOrder];
        setPurchaseHistory(updatedHistory);
        localStorage.setItem('purchaseHistory', JSON.stringify(updatedHistory));
        
        alert(`Заказ оформлен! Спасибо за покупку!`);
    };

    return (
        <>
        <Header />
        <div className="wrapper p-40">
            <h1 className="mb-30">Мой профиль</h1>
            
            <div className="d-flex justify-between">
            {/* Информация о пользователе */}
            <div className="mb-30">
                <h2>Информация</h2>
                <p>👤 Имя: Гость</p>
                <p>📧 Email: guest@example.com</p>
                <button 
                onClick={completePurchase}
                className="greenButton"
                style={{ marginTop: '20px' }}
                >
                Оформить текущий заказ
                </button>
            </div>

            {/* Статистика */}
            <div>
                <h2>Статистика</h2>
                <p>👟 Всего покупок: {purchaseHistory.length}</p>
                <p>💸 Всего потрачено: {purchaseHistory.reduce((sum, order) => sum + order.total, 0)} руб.</p>
            </div>
            </div>

            {/* История покупок */}
            <h2 className="mt-30 mb-20">История покупок</h2>
            
            {purchaseHistory.length === 0 ? (
            <div className="cartEmpty d-flex align-center justify-center flex-column">
                <img width="120" src="/img/empty-cart.jpg" alt="Empty" />
                <h2>У вас пока нет покупок</h2>
                <p>Купите первую пару кроссовок!</p>
            </div>
            ) : (
            <div className="d-flex flex-column">
                {purchaseHistory.map((order) => (
                <div key={order.id} className="cartItem mb-20">
                    <div className="d-flex justify-between align-center">
                    <div>
                        <h3>Заказ #{order.id}</h3>
                        <p className="opacity-5">Дата: {order.date}</p>
                    </div>
                    <b>Итого: {order.total} руб.</b>
                    </div>
                    <div className="d-flex flex-column mt-20">
                    {order.items.map((item, index) => (
                        <div key={index} className="d-flex align-center mb-10">
                        <img src={item.imageUrl} width="50" height="50" alt={item.title} />
                        <div className="ml-10">
                            <p>{item.title}</p>
                            <b>{item.price} руб.</b>
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
                ))}
            </div>
            )}
        </div>
        </>
    );
    }

    export default Profile;