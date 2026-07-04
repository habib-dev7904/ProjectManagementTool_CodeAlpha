import { BrowserRouter, Routes, Route } from "react-router-dom";
import socket from "./services/socket";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Profile from "./pages/Profile";
import { useState, useEffect } from "react";
function App() {
  
  useEffect(() => {
    socket.on("connect", () => {
        console.log("Connected:", socket.id);
    });

    return () => {
        socket.off("connect");
    };
}, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/projects/:id" element={<ProjectDetails />} />

        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;