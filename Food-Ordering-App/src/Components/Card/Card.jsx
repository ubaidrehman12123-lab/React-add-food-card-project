import React from "react";
import "./Card.css";
import CartImage from "../../assets/img/Cart.png";

const Card = ({ cart, removeFromCart }) => {
  return (
    <div className="cards-body">
      <div className="cartList-nav">
        <img src={CartImage} alt="Cart" />
        <h3>Cart</h3>
      </div>

      <div className="cards-content">
        {cart.map((item) => (
          <div key={item.id}>
            <img src={item.Image} alt={item.name} width="80" />
            <div>
              <h3>{item.name}</h3>
              <p>Rs {item.Price}</p>
            </div>
            <button
              className="removeBtn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="card-footer">Footer</div>
    </div>
  );
};

export default Card;
