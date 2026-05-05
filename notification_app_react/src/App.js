import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNotification, removeNotification } from "./redux/actions";

function App() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.notifications);

  const handleAdd = () => {
    if (message === "") return;
    dispatch(addNotification(message));
    setMessage("");
  };

  return (
    <div style={{
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Arial",
      background: "linear-gradient(to right, #74ebd5, #ACB6E5)",
      height: "100vh",
      paddingTop: "50px"
    }}>

      <h2>Notifications</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter notification"
        style={{
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          marginRight: "5px"
        }}
      />

      <button
        onClick={handleAdd}
        style={{
          padding: "8px 12px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white",
          cursor: "pointer"
        }}
      >
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {notifications.map((note, index) => (
          <li key={index} style={{
            background: "white",
            margin: "10px auto",
            padding: "10px",
            width: "250px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
          }}>
            {note}
            <button
              onClick={() => dispatch(removeNotification(index))}
              style={{
                marginLeft: "10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 8px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Dismiss
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;