import { useState, useEffect } from 'react';
import './Shop.css';

const Shop = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => {
      setProducts(data);
      setLoading(false);
    }) 
    .catch(error => {
      setLoading(false);
    })
  }, []);

  if (loading) return <div>Loading...</div>

  return (
    <div className='shop-container'>
      <h2>Shop</h2>
      <div className='total-products'>Total products: {products.length}</div>

      <div className='shop-items'>
        {products.map(product => (
          <div className='item-card' key={product.id}>
            <img className='product-img' src={product.image} alt={product.title} />
            <h3>{product.title.substring(0, 30)}...</h3>
            <p>${product.price}</p>
            <button className='addBtn' onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>        
    </div>
  )
 
};

export default Shop;