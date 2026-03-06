import { Link } from "react-router-dom";
import '../App.css'
import { MdHome } from "react-icons/md";
import { RiShoppingBag2Fill } from "react-icons/ri";
import { BsCart } from "react-icons/bs";

const Navigation = ({ cartCount }) => {
    return (
        <header>
            <h1>Meow Mart</h1>
            <nav>
                <ul className="links">
                    <li><Link className="home-link" to="/"><MdHome size='3rem' /></Link></li>
                    <li><Link className="shop-link" to="/shop"><RiShoppingBag2Fill  size='3rem' /></Link></li>
                    <li><Link className="cart-link" to="/cart">
                            <BsCart  size='3rem' /> 
                            <span className="cart-count"> {cartCount ? cartCount : ''}</span>
                        </Link>
                    </li>
                </ul>
            </nav>

        </header>

    );
};

export default Navigation;