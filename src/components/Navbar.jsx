import './Navbar.css'

function Navbar() {
    return (
        <div className='navbar'>
            <header>Buy Better</header>
            <div className="navBtns">
                <button className="home">Home</button>
                <button className="shop">Shop</button>
                <button className="cart">Cart</button>
            </div>
        </div>
    )
}

export default Navbar;