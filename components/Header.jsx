import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <nav>
      <Link to="/">Главная</Link>
      <Link to="/menu">Меню</Link>
      <Link to="/cart">Корзина</Link>
      <Link to="/checkout">Оформить заказ</Link>
    </nav>
  );
}
