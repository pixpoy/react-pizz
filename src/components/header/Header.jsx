import './header.css'
import { RiShoppingCartLine } from "react-icons/ri";
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <header>
        <div className='logo'>
            <img width={30} src="https://my-react-pizza-v2.netlify.app/static/media/pizza-logo.56ac87032d8f6fdf863326acd06c0d97.svg" alt="" />
            <div>
                <h4>REACT PIZZA V2</h4>
                <p>самая вкусная пицца во вселенной</p>
            </div>
        </div>
        <div className='search'>
            <span><IoSearchOutline /></span>
            <input type="text" placeholder='Поиск пиццы...'/>
        </div>
        <div className='cart-btn'>
          <a href="">
            <span>100$ </span> &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
            <span><RiShoppingCartLine /></span>
          </a>
        </div>
    </header>
  )
}

export default Header