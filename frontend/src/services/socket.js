import { io } from "socket.io-client";

const socket = io("http://localhost:5001", {
  autoConnect: true,
});

socket.on("connect", () => {
  console.log("✅ Socket Connected:", socket.id);
});

socket.on("disconnect", () => {
  console.log("❌ Socket Disconnected");
});

export default socket;