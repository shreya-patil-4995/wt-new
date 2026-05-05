import React, { useState, useEffect } from "react";

function App() {

  const [time, setTime] = useState(new Date());
  const [running, setRunning] = useState(true);

  useEffect(() => {

    if (running) {
      const interval = setInterval(() => {
        setTime(new Date());
      }, 1000);

      return () => clearInterval(interval);
    }

  }, [running]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Digital Clock</h1>

      <h2>{time.toLocaleTimeString()}</h2>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Stop</button>

    </div>
  );
}

export default App;