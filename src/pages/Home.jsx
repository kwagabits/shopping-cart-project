import './Home.css';
import Logo from '../assets/logo.jpeg'

function Home(){
    return (
        <div className='display'>

            <div className='logo'>
                <img src={Logo} className="logo" alt="Buy Better logo" />
            </div>

            <p>This is Buy Better. Your number one online shopping center. Click shop and see what we have in store for you.</p>
            <button className='shop'>Shop</button>
        </div>
    )
}

export default Home