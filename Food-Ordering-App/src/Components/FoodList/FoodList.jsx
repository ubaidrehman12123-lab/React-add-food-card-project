import React from "react";
import "./FoodList.css";
import restaurent from "../../assets/img/restaurant.png";
// import LiContent from "../LiContent/LiContent";

const FoodList = ({ FoodItems, addToCart }) => {
  return (
    <div className="FoodList-body">
      <div className="FoodList-nav">
        <img src={restaurent} alt="Restuarent-img" />
        <h3>FoodList</h3>
      </div>

      <div className="food-content">
        {FoodItems.map((item) => {
          return (
            <div key={item.id}>
              <img src={item.Image} alt={item.name} width="100%" />
              <h3>{item.name}</h3>
              <p>Rs {item.Price}</p>

              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FoodList;
