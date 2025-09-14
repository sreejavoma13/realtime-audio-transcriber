// src/App.jsx
import React from "react";
import { useSocket } from "./hooks/useSocket";

function App() {
  const socketRef = useSocket();
  //function to send message to backend for testing
  const sendMessage = () => {
    if (socketRef.current) {
      socketRef.current.emit("message", { text: "Hello from frontend!" });
    }
  };

  return (
    <div>
      <h1>Socket.IO Frontend</h1>
      <button onClick={sendMessage}>Send Message</button>
    </div>
  );
}

export default App;
