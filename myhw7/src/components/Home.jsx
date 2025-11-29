import { Link } from 'react-router-dom';
import Navbar from './Navbar';

function Home() {
  return (
    <div>
      <Navbar />
      <h1>Главная страница</h1>
      <Link to="/about">
        <button>Перейти на О нас</button>
      </Link>
      <Link to="/contacts">
        <button>Перейти на Контакты</button>
      </Link>
    </div>
  );
}

export default Home;
