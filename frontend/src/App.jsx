import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Games from "./pages/Games";
import TopUp from "./pages/TopUp";
import Transaction from "./pages/Transaction";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/games" element={<Games />} />
      <Route path="/topup/:gameId" element={<TopUp />} />
      <Route path="/transactions" element={<Transaction />} />
    </Routes>
  );
}

export default App;
