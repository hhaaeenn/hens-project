require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

const path = require("path");
app.use("/games", express.static(path.join(__dirname, "../frontend/public/games")));

// ─── DATABASE CONNECTION POOL ────────────────────────────────────────────────
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "haensup_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test koneksi database saat server start
(async () => {
  try {
    const conn = await pool.getConnection();
    console.log("✅ Database haensup_db berhasil terkoneksi!");
    conn.release();
  } catch (err) {
    console.error("❌ Gagal koneksi database:", err.message);
  }
})();

const JWT_SECRET = process.env.JWT_SECRET || "haensup_secret_key";

// ─── HELPER: Auth Middleware ─────────────────────────────────────────────────
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token tidak ditemukan" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Token tidak valid" });
  }
};

// ─── TEST ────────────────────────────────────────────────────────────────────
app.get("/api/test", (req, res) => {
  res.json({ message: "✅ Backend HaensUp berjalan!", db: process.env.DB_NAME });
});

// ─── AUTH ────────────────────────────────────────────────────────────────────

// Register
app.post("/api/auth/register", async (req, res) => {
  const { nama, email, password, no_hp } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email dan password wajib diisi" });
  }
  try {
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ message: "Email sudah terdaftar" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (nama, email, password, no_hp) VALUES (?, ?, ?, ?)",
      [nama, email, hashed, no_hp]
    );
    res.status(201).json({ message: "Registrasi berhasil", userId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(401).json({ message: "Email atau password salah" });
    }
    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Email atau password salah" });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      message: "Login berhasil",
      token,
      user: { id: user.id, nama: user.nama, email: user.email, saldo: user.saldo, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ─── GAMES ───────────────────────────────────────────────────────────────────

// Get semua games (status aktif saja)
app.get("/api/games", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nama_game AS name, nama_game, icon_url, kategori AS category, kategori, status FROM games WHERE status = 'aktif' ORDER BY nama_game"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data games", error: err.message });
  }
});

// Get game by ID
app.get("/api/games/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nama_game AS name, nama_game, icon_url, kategori AS category, kategori, status FROM games WHERE id = ?",
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Game tidak ditemukan" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data game", error: err.message });
  }
});

// ─── PRODUK ──────────────────────────────────────────────────────────────────

// Get semua produk berdasarkan game_id
app.get("/api/produk/game/:gameId", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.id, p.game_id, p.nama_produk AS name, p.nama_produk, p.jumlah_diamond, 
              p.harga AS price, p.harga, p.biaya_admin, p.status
       FROM produk p
       WHERE p.game_id = ? AND p.status = 'aktif'
       ORDER BY p.harga ASC`,
      [req.params.gameId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data produk", error: err.message });
  }
});

// ─── METODE PEMBAYARAN ────────────────────────────────────────────────────────

// Get semua metode pembayaran aktif
app.get("/api/pembayaran", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nama AS name, tipe, logo_url FROM metode_pembayaran WHERE status = 'aktif' ORDER BY tipe, nama"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil metode pembayaran", error: err.message });
  }
});

// ─── TRANSAKSI ────────────────────────────────────────────────────────────────

// Buat transaksi baru
app.post("/api/transaksi", async (req, res) => {
  const { user_id, produk_id, id_game, server_game, metode_pembayaran, total_bayar } = req.body;
  if (!produk_id || !id_game || !total_bayar) {
    return res.status(400).json({ message: "Data transaksi tidak lengkap" });
  }
  try {
    // Generate kode transaksi unik
    const kode = "TRX-" + Date.now().toString(36).toUpperCase();
    const [result] = await pool.query(
      `INSERT INTO transaksi 
        (user_id, produk_id, id_game, server_game, metode_pembayaran, total_bayar, kode_transaksi, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [user_id || null, produk_id, id_game, server_game || null, metode_pembayaran, total_bayar, kode]
    );
    res.status(201).json({
      message: "Transaksi berhasil dibuat",
      kode_transaksi: kode,
      transaksi_id: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ message: "Gagal membuat transaksi", error: err.message });
  }
});

// Cek status transaksi by kode_transaksi
app.get("/api/transaksi/status", async (req, res) => {
  const { kode } = req.query;
  if (!kode) {
    return res.status(400).json({ message: "Kode transaksi wajib diisi" });
  }
  try {
    const [rows] = await pool.query(
      `SELECT t.id, t.kode_transaksi, t.id_game, t.server_game,
              t.metode_pembayaran, t.status, t.total_bayar, t.created_at,
              p.nama_produk, p.jumlah_diamond,
              g.nama_game
       FROM transaksi t
       LEFT JOIN produk p ON t.produk_id = p.id
       LEFT JOIN games g ON p.game_id = g.id
       WHERE t.kode_transaksi = ?`,
      [kode]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "Transaksi tidak ditemukan" });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data transaksi", error: err.message });
  }
});

// Get transaksi by user_id
app.get("/api/transaksi/user/:userId", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.id, t.kode_transaksi, t.id_game, t.server_game,
              t.metode_pembayaran, t.status, t.total_bayar, t.created_at,
              p.nama_produk, p.jumlah_diamond,
              g.nama_game
       FROM transaksi t
       LEFT JOIN produk p ON t.produk_id = p.id
       LEFT JOIN games g ON p.game_id = g.id
       WHERE t.user_id = ?
       ORDER BY t.created_at DESC`,
      [req.params.userId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil transaksi", error: err.message });
  }
});

// ─── SERVER START ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  const os = require("os");
  const localIps = [];
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        localIps.push(iface.address);
      }
    }
  }

  console.log(`🚀 Server HaensUp Backend running at http://localhost:${PORT}`);
  console.log(`📱 Test: http://localhost:${PORT}/api/test`);
  console.log(`🎮 Games: http://localhost:${PORT}/api/games`);
  if (localIps.length > 0) {
    localIps.forEach(ip => {
      console.log(`🔌 HP Fisik / Emulator (Wifi): http://${ip}:${PORT}/api/`);
    });
  } else {
    console.log(`🔌 HP Fisik / Emulator (Wifi): Hubungkan PC ke Wi-Fi untuk testing di HP`);
  }
});
