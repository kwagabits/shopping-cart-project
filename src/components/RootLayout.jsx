import './RootLayout.css'
import { NavLink, Outlet } from 'react-router-dom';

function RootLayout() {
    return (
        <div className='layout-container'>
            <header>
                <h1> Buy Better</h1>
                <nav>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/shop">Shop</NavLink>
                    <NavLink to="/cart">Cart</NavLink>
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