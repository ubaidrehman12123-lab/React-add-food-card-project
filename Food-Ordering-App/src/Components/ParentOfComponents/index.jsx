import React, { useState } from "react";
import "./index.css";
import FoodList from "../FoodList/FoodList";
import Card from "../Card/Card";
import Burger from "../../assets/img/Burger.jfif";
// import Logo from '../../assets/img/Logo.png'

const index = () => {
  const FoodItems = [
    { id: 1, name: "Burger", Price: 500, Image: Burger },
    { id: 2, name: "Pizza", Price: 700, Image: Burger },
    { id: 3, name: "Frise", Price: 600, Image: Burger },
    { id: 4, name: "Biryani", Price: 300, Image: Burger },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (items) => {
    setCart([...cart, items]);
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };
  return (
    <div className="parentOfComponents">
      <FoodList FoodItems={FoodItems} addToCart={addToCart} />
      <Card cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
};

export default index;
