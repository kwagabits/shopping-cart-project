import './Home.css';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.jpg'

const Home = () => {
  return (
    <div className="home-container">
      <h2>Welcome to our Shop</h2>
      <img src={Logo} className= 'logoImg' alt='Company Logo' />
      <p>Find the best products here!</p>
      <Link className='start-shopping' to="/shop">Start Shopping</Link>
      
    </div>
  );
};

export default Home;