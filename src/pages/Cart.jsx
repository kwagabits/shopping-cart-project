import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = ({ cartItems, removeFromCart, updateQuantity }) => {

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className='empty-cart'>
        <h2>Your Cart</h2>
        <p>Your cart is empty</p>
        <Link className='continue-shopping' to="/shop">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.map(item => (
        <div className='cart-item' key={item.id}>
          <img className='cart-item-img' src={item.image} alt={item.title} />
          <div className='item-info'>
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <div className='quantity'>
              <span>Quantity: {item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
              <button className='removeBtn' onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
      <Link className='continue-shopping' to="/shop">Continue Shopping</Link>


    </div>
  );
};

export default Cart;