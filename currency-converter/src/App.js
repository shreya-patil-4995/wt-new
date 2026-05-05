import React, { useState } from "react";

function App() {
  const [dollar, setDollar] = useState("");
  const [rupee, setRupee] = useState(0);

  const rate = 83; // 1 USD = 83 INR (fixed rate)

  const convert = () => {
    const result = dollar * rate;
    setRupee(result);
  };

  return (
    <div style={{
      textAlign: "center",
      marginTop: "100px",
      fontFamily: "Arial"
    }}>
      <h2>Currency Converter</h2>

      <input
        type="number"
        placeholder="Enter Dollars"
        value={dollar}
        onChange={(e) => setDollar(e.target.value)}
        style={{ padding: "8px", margin: "10px" }}
      />

      <br />

      <button
        onClick={convert}
        style={{
          padding: "8px 15px",
          cursor: "pointer",
          margin: "10px"
        }}
      >
        Convert to Rupees
      </button>

      <h3>Rupees: ₹ {rupee}</h3>
    </div>
  );
}

export default App;