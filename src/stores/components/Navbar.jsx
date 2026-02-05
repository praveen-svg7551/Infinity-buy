









import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import HoverCart from '../../Hover/HoverCart';
import { useState } from 'react';
import Cart from '../../Hover/Cart';

const Navbar = () => {

  const [showList, setShowList] = useState(false);
  const [showCart, setShowCart] = useState(false);

  function handleMouseOver() {
    setShowList(true);
  }
  function handleMouseOut() {
    setShowList(false);
  }
  function handleMouseOverShowCart() {
    setShowCart(true);
  }
  function handleMouseOutShowCart() {
    setShowCart(false);
  }

  const { cartItems } = useCart()
  return (
    <>

      <div className=" container flex justify-around bg-red-50 items-center p-6 cursor-pointer  min-w-full">
        <div className="text-sky-950 text-2xl ">
          Infinity Buy
        </div>
        <div className="  bg-red-200  w-[400px] pl-1 rounded-[3px]  ">
          <input type="text" placeholder='Search for Products and Brands and More' />
        </div>
        <div
          className="transition duration-700 ease-in-out"
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          {showList && <HoverCart />}
          <div className="user">

            <Link to='/login'><div className=" bg-red-50 hover:bg-sky-950 hover:text-red-50 p-2 rounded-[3px] text-sky-950 transition duration-700 ease-in-out">Login</div></Link>
          </div>
        </div>
        <Link to='/cart'>
          <div className="bg-red-50 p-2 rounded-[3px]"
            onMouseOver={handleMouseOverShowCart}
            onMouseOut={handleMouseOutShowCart}
          >
            {showCart && <Cart />}
            cart
            <span>
              {cartItems.length}
            </span>
          </div>
        </Link>
        <div className="text-sky-950 ">
          20 Min Delivery
        </div>
      </div>
      <nav className="flex">
        <ul className='flex justify-around p-7  mt-1 bg-sky-950 min-w-full text-red-50 overflow-x-scroll sm:gap-7'>
          <li className='sm: pl-7'><NavLink to="/ac" activeClassName="active">AC</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/books" activeClassName="active">BOOKS</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/computer" activeClassName="active">COMPUTERS</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/fridge" activeClassName="active">FRIDGE</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/furniture" activeClassName="active">FURNITURE</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/kitchen" activeClassName="active">KITCHEN</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/men" activeClassName="active">MEN</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/mobile" activeClassName="active">MOBILE</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/speaker" activeClassName="active">SPEAKER</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/tv" activeClassName="active">TV</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/watch" activeClassName="active">WATCHES</NavLink></li>
          <li className='sm: pl-7'><NavLink to="/women" activeClassName="active">WOMEN</NavLink></li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar