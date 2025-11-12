import React from "react";
import { useNavigate } from "react-router-dom";

function ReserveTable() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/confirmation");
  };

  return (
    <section style={{ textAlign: "center", padding: "4rem" }}>
      <h2>Reserve Your Table 🪑</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: "2rem" }}>
        <input type="text" placeholder="Your Name" required /> <br /><br />
        <input type="date" required /> <br /><br />
        <input type="time" required /> <br /><br />
        <button type="submit">Confirm Reservation</button>
      </form>
    </section>
  );
}

export default ReserveTable;