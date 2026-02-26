import './RootLayout.css'
import { NavLink, Outlet } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { RiShoppingBag2Fill } from 'react-icons/ri';
import { BsCart } from 'react-icons/bs';

function RootLayout() {
    return (
        <div className='layout-container'>
            <header>
                <h1> Buy Better</h1>
                <nav>
                    <NavLink to="/">
                        <FaHome />
                    </NavLink>

                    <NavLink to="/shop">
                        <RiShoppingBag2Fill />
                    </NavLink>

                    <NavLink to="/cart">
                        <BsCart />
                    </NavLink>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>Created by Zu</p>
            </footer>
        </div>
    )
}

export default RootLayout;