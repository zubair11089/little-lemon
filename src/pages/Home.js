import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="home-content">
        <h1>Welcome to Little Lemon 🍋</h1>
        <p>Delicious Mediterranean food made fresh daily!</p>
        <button className="reserve-btn" onClick={() => navigate("/reserve")}>
          Reserve a Table
        </button>
      </div>
    </section>
  );
}

export default Home;