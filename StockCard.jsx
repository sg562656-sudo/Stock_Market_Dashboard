import React from "react";

function StockCard({ stock }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "200px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
    }}>
      <h3>{stock.symbol}</h3>
      <p>Price: ${stock.price}</p>
      <p>Change: {stock.changesPercentage}%</p>
    </div>
  );
}

export default StockCard;