import React, { useState, useEffect } from "react";

function App() {

  // store theme
  const [darkMode, setDarkMode] = useState(false);

  // load saved theme (persist)
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
    }
  }, []);

  // save theme when changed
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // styles based on theme
  const style = {
    backgroundColor: darkMode ? "#222" : "#fff",
    color: darkMode ? "#fff" : "#000",
    height: "100vh",
    textAlign: "center",
    paddingTop: "100px",
    transition: "0.3s"
  };

  return (
    <div style={style}>

      <h1>{darkMode ? "Dark Mode" : "Light Mode"}</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Theme
      </button>

    </div>
  );
}

export default App;