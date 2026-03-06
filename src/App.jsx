import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'


function App() {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);

      if (existingItem) {
        return prevItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      } else {
        return [ ...prevItems, {...product, quantity: 1}];
      }

    });
   
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    const quantity = Number(newQuantity);

    if(isNaN(quantity) || quantity < 1) return;

    setCartItems(prevItems =>
      prevItems.map(item => item.id === id ? {...item, quantity: quantity} : item)
    );

  };

  const cartCount = cartItems.reduce((total, item) => {
    const quantity = Number(item.quantity) || 0;
    return total + quantity;
  }, 0);


  return (
    <div className='app-container'>
      <BrowserRouter>
        <Navigation cartCount={cartCount} />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/shop' element={<Shop addToCart={addToCart} />} />
            <Route path='/cart' element={
              <Cart 
                cartItems={cartItems}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            } />
          </Routes>
        <Footer />
      </BrowserRouter>
    </div>

  )
 
}

export default App
