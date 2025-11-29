import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/">Главная</Link>
      <Link to="/about">О нас</Link>
      <Link to="/contacts">Контакты</Link>
    </nav>
  );
}

export default Navbar;
