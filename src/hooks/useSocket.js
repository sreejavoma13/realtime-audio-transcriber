// src/hooks/useSocket.js
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000"; // backend URL

export const useSocket = () => {
  const socketRef = useRef(null);

  useEffect(() => {
    // Connect to backend
    socketRef.current = io(SOCKET_URL, {
      transports: ["websocket"],
    });

    // On connect
    socketRef.current.on("connect", () => {
      console.log("Connected to server:", socketRef.current.id);
    });

    // On disconnect
    socketRef.current.on("disconnect", () => {
      console.log("Disconnected from server");
    });

    // Cleanup on unmount
    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  return socketRef;
};
