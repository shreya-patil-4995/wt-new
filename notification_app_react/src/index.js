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
    <div style={{ textAlign: "center" }}>
      <h2>Notifications</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter notification"
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {notifications.map((note, index) => (
          <li key={index}>
            {note}
            <button onClick={() => dispatch(removeNotification(index))}>
              Dismiss
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;