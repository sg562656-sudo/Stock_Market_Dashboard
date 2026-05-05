import React, { useEffect, useState } from "react";
import StockCard from "./StockCard";

function Stocks() {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://financialmodelingprep.com/api/v3/quote/AAPL,GOOG,MSFT,TSLA,AMZN?apikey=demo")
      .then(res => res.json())
      .then(data => setStocks(data))
      .catch(() => alert("Error fetching data"));
  }, []);

  const filtered = stocks.filter((s) =>
    s.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Stock Dashboard</h2>

      <input
        placeholder="Search stock..."
        style={{ padding: "8px", marginBottom: "20px" }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{
        display: "flex",
        flexWrap: "wrap"
      }}>
        {filtered.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </div>
    </div>
  );
}

export default Stocks;