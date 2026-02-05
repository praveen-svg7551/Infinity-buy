import React from "react";
import { Link, useNavigate } from "react-router-dom";

const HoverCart = () => {
  const navigate = useNavigate();

  const handleClick = (e, path) => {
    e.preventDefault(); // Prevent default link behavior
    navigate(path, { replace: true }); // Navigate & remove history
  };

  return (
    <div className="absolute top-[80px] bg-sky-950 p-5 text-2xl text-red-50 transition delay-700 ease-in-out">
      <ul>
        <li className="p-2 hover:bg-sky-900"><Link to="/profile" onClick={(e) => handleClick(e, "/profile")}>My Profile</Link></li>
        <li className="p-2 hover:bg-sky-900"><Link to="/orders" onClick={(e) => handleClick(e, "/orders")}>Orders</Link></li>
        <li className="p-2 hover:bg-sky-900"><Link to="/rewards" onClick={(e) => handleClick(e, "/rewards")}>Rewards</Link></li>
        <li className="p-2 hover:bg-sky-900"><Link to="/giftcard" onClick={(e) => handleClick(e, "/giftcard")}>Gift Cards</Link></li>
        <li className="p-2 hover:bg-sky-900"><Link to="/wishlist" onClick={(e) => handleClick(e, "/wishlist")}>Wishlist</Link></li>
      </ul>
    </div>
  );
};

export default HoverCart;
