import { useNavigate } from 'react-router-dom';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import './Cart.css';

function Cart(){

    const navigate = useNavigate();

    return (
        <div className='cart-container'>

            <button className='continue-shopping' onClick={() => navigate('/shop')}>Continue Shopping</button>
            <div className='cart-list'>


            </div>

            <div className='cart-card-info'>
                <h3>Card Details</h3>
                <h4>Card Type</h4>
                <div className='card-logos'>
                    <img></img>
                    <img></img>
                    <img></img>
                    <img></img>
                </div>

                <form className='card-form'>

                    <label htmlFor="name">Name on Card</label>
                    <input 
                        type='text'
                        id='name'
                        name='name'
                        placeholder='Name'
                    />

                    <label htmlFor="number">Card Number</label>
                    <input 
                        type='number'
                        id='number'
                        name='number'
                        placeholder='1111 2222 3333 4444'
                    />

                    <label htmlFor="expiration">Expiration date</label>
                    <input 
                        type='date'
                        id='expiration'
                        name='expiration'
                        placeholder='mm/yy'
                    />

                    <label htmlFor="CVV">CVV</label>
                    <input 
                        type='number'
                        id='CVV'
                        name='CVV'
                        placeholder='123'
                    />
                </form>

                <div className='purchase-totals'>
                    <p>Subtotal:</p>
                    <p>Shipping:</p>
                    <p>Total(tax incl.):</p>

                    <button className='checkout-btn'>$500  Checkout<AiOutlineCheckCircle /></button>
                </div>



            </div>
        </div>
    )

}

export default Cart;