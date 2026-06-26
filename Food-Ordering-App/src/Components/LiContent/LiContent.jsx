import React from "react";
import "./LiContent.css";
import Burger from "../../assets/img/Burger.jfif";
import { Navigate, useNavigate } from "react-router-dom";

const LiContent = ({ title }) => {
  return (
    <div className="main-Body">
      <article className="food-card">
        <figure>
          <img src={Burger} alt="Burger" />
        </figure>

        <section className="Li-content">
          <h3>{title}</h3>
          <p>Rs 500</p>
        </section>

        <div className="addBtn">
          <button onClick={() => handleAddItems(iten)}> Add to Cart</button>
        </div>
      </article>
    </div>
  );
};

export default LiContent;
