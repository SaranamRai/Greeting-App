import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [serverMessage, setServerMessage] = useState("");
  const [inputMessage, setInputMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/greet")
      .then((res) => res.json())
      .then((data) => {
        setServerMessage(data.message);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handleUpdate = () => {
    if (inputMessage.trim() !== "") {
      setServerMessage(inputMessage);
      setInputMessage("");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Live Greeting App</h1>
        <p className="message">{serverMessage}</p>

        <input
          type="text"
          placeholder="Enter new greeting"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
        />

        <button onClick={handleUpdate}>Update Message</button>
      </div>
    </div>
  );
}

export default App;
