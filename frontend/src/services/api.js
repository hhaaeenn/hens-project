// src/services/api.js
// Gunakan proxy Vite agar tidak ada CORS issue (lihat vite.config.js)
const API_URL = "/api";

export const api = {
  // ─── AUTH ────────────────────────────────────────────────
  login: async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  register: async (data) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // ─── GAMES ───────────────────────────────────────────────
  getGames: async () => {
    const res = await fetch(`${API_URL}/games`);
    return res.json();
  },

  getGame: async (id) => {
    const res = await fetch(`${API_URL}/games/${id}`);
    return res.json();
  },

  // ─── PRODUK ──────────────────────────────────────────────
  getProducts: async (gameId) => {
    const res = await fetch(`${API_URL}/produk/game/${gameId}`);
    return res.json();
  },

  // ─── METODE PEMBAYARAN ───────────────────────────────────
  getPaymentMethods: async () => {
    const res = await fetch(`${API_URL}/pembayaran`);
    return res.json();
  },

  // ─── TRANSAKSI ───────────────────────────────────────────
  createTransaksi: async (data) => {
    const res = await fetch(`${API_URL}/transaksi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  getTransaksiByUser: async (userId) => {
    const res = await fetch(`${API_URL}/transaksi/user/${userId}`);
    return res.json();
  },
};
