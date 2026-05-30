import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGamepad, FaShoppingCart, FaTrophy, FaUser, FaSearch, FaFire, FaStar } from "react-icons/fa";
import Swal from "sweetalert2";
import { api } from "../services/api";

// ── Daftar game lengkap (fallback jika backend offline) ──────────────────────
const ALL_MOCK_GAMES = [
  { id: 1,  name: "Mobile Legends",      category: "MOBA", icon_url: "/games/mobile_legends.png" },
  { id: 2,  name: "PUBG Mobile",         category: "Battle Royale", icon_url: "/games/pubg_mobile.png" },
  { id: 3,  name: "Free Fire",           category: "Battle Royale", icon_url: "/games/free_fire.png" },
  { id: 4,  name: "Genshin Impact",      category: "RPG", icon_url: "/games/genshin_impact.png" },
  { id: 5,  name: "Honkai: Star Rail",   category: "RPG", icon_url: "/games/honkai_star_rail.png" },
  { id: 6,  name: "Call of Duty Mobile", category: "FPS", icon_url: "/games/call_of_duty_mobile.png" },
  { id: 7,  name: "Valorant",            category: "FPS", icon_url: "/games/valorant.png" },
  { id: 8,  name: "Arena of Valor",      category: "MOBA", icon_url: "/games/arena_of_valor.png" },
  { id: 9,  name: "Wild Rift",           category: "MOBA", icon_url: "/games/wild_rift.png" },
  { id: 10, name: "Clash of Clans",      category: "Strategy", icon_url: "/games/clash_of_clans.png" },
  { id: 11, name: "Clash Royale",        category: "Strategy", icon_url: "/games/clash_royale.png" },
  { id: 12, name: "Brawl Stars",         category: "Action", icon_url: "/games/brawl_stars.png" },
  { id: 13, name: "Pokémon Unite",       category: "MOBA", icon_url: "/games/pokemon_unite.png" },
  { id: 14, name: "Roblox",             category: "Sandbox", icon_url: "/games/roblox.png" },
  { id: 15, name: "Ragnarok M",          category: "MMORPG", icon_url: "/games/ragnarok_m.png" },
  { id: 16, name: "Rise of Kingdoms",    category: "Strategy", icon_url: "/games/rise_of_kingdoms.png" },
  { id: 17, name: "Tower of Fantasy",    category: "RPG", icon_url: "/games/tower_of_fantasy.png" },
  { id: 18, name: "Stumble Guys",        category: "Party", icon_url: "/games/stumble_guys.png" },
  { id: 19, name: "One Piece Bounty",    category: "Action", icon_url: "/games/one_piece_bounty.png" },
  { id: 20, name: "Fortnite",           category: "Battle Royale", icon_url: "/games/fortnite.png" },
];

const CATEGORY_COLORS = {
  MOBA:         "bg-blue-400/20 text-blue-100",
  "Battle Royale": "bg-orange-400/20 text-orange-100",
  FPS:          "bg-red-400/20 text-red-100",
  RPG:          "bg-purple-400/20 text-purple-100",
  Strategy:     "bg-teal-400/20 text-teal-100",
  Action:       "bg-pink-400/20 text-pink-100",
  MMORPG:       "bg-green-400/20 text-green-100",
  Sandbox:      "bg-yellow-400/20 text-yellow-100",
  Party:        "bg-cyan-400/20 text-cyan-100",
};

const GAME_EMOJIS = {
  MOBA: "⚔️", "Battle Royale": "🔫", FPS: "🎯", RPG: "🐉",
  Strategy: "🏰", Action: "💥", MMORPG: "🌍", Sandbox: "🧱", Party: "🎉",
};

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGames();
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Gagal parse user data:", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    Swal.fire({
      title: "Logout Berhasil",
      text: "Sampai jumpa lagi!",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
      background: '#0f172a',
      color: '#fff',
      iconColor: '#38bdf8'
    });
  };

  const fetchGames = async () => {
    try {
      const data = await api.getGames();
      setGames(data && data.length > 0 ? data : ALL_MOCK_GAMES);
    } catch {
      setGames(ALL_MOCK_GAMES);
    } finally {
      setLoading(false);
    }
  };

  const filteredGames = games.filter((g) =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/20 shadow-lg"
           style={{ background: "rgba(61, 107, 138, 0.75)" }}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">

          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                 style={{ background: "linear-gradient(135deg, #FFD400, #FF8C00)" }}>
              <FaGamepad className="text-gray-900 text-xl" />
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-wide">
              HAENS<span style={{ color: "#FFD400" }}>.UP</span>
            </h1>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-8">
            {[["Home", "/"], ["Games", "/games"], ["Transactions", "/transactions"]].map(([label, path]) => (
              <Link key={label} to={path}
                className="text-white/90 font-medium hover:text-yellow-300 transition-colors relative group">
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Auth / Profile Area */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3 bg-slate-900/60 border border-white/10 rounded-full py-1.5 pl-3 pr-1.5 backdrop-blur-md">
                <div className="flex flex-col text-right">
                  <span className="text-white font-semibold text-sm flex items-center gap-1.5 justify-end">
                    {user.nama}
                    {user.role === "admin" && (
                      <span className="px-2 py-0.5 text-[9px] bg-red-500/20 text-red-300 border border-red-500/30 rounded-full font-bold uppercase tracking-wider flex items-center gap-0.5" title="Administrator">
                        🛡️ Admin
                      </span>
                    )}
                  </span>
                  <span className="text-yellow-300 font-mono text-xs font-bold">
                    Rp {user.saldo ? user.saldo.toLocaleString() : "0"}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-yellow-400/20 border border-yellow-400/30 flex items-center justify-center text-yellow-300">
                  <FaUser className="text-sm" />
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 bg-red-500/25 border border-red-500/30 text-red-200 hover:bg-red-500/40 hover:text-white rounded-full text-xs font-semibold transition-all cursor-pointer shadow-[0_2px_10px_rgba(239,68,68,0.15)]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-3">
                <Link to="/login" className="btn-secondary py-2 px-5 text-sm">Sign In</Link>
                <Link to="/register" className="btn-primary py-2 px-5 text-sm hidden sm:block">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div className="relative container mx-auto px-4 pt-20 pb-12 text-center overflow-hidden">
        {/* Decorative glow blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[500px] h-[500px] rounded-full blur-[120px] -z-10 pointer-events-none"
             style={{ background: "rgba(255, 203, 0, 0.15)" }} />
        <div className="absolute top-0 right-1/4 w-[250px] h-[250px] rounded-full blur-[80px] -z-10 pointer-events-none"
             style={{ background: "rgba(255, 140, 0, 0.12)" }} />

        {/* Star decorations */}
        <FaStar className="absolute top-8 left-8 text-yellow-300/40 text-4xl animate-star" />
        <FaStar className="absolute bottom-8 right-8 text-yellow-300/30 text-3xl animate-star" style={{ animationDelay: "2s" }} />

        <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 backdrop-blur-md"
               style={{ background: "rgba(255,203,0,0.15)", border: "1px solid rgba(255,203,0,0.35)" }}>
            <FaFire className="text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-100">Top Up Platform Terpercaya #1</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Elevate Your <br />
            <span className="animate-pulse-glow"
                  style={{ WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text",
                           backgroundImage: "linear-gradient(90deg, #FFD400, #FFCB00, #FF8C00)",
                           backgroundClip: "text" }}>
              Gaming Experience
            </span>
          </h1>

          <p className="text-lg text-white/75 mb-12 max-w-2xl mx-auto font-light">
            Top up diamonds, UC, dan game credits secara instan. Harga terbaik dengan proses otomatis 24/7.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="max-w-xl mx-auto mb-16 relative z-10">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"
                 style={{ background: "linear-gradient(90deg,#FFD400,#FF8C00)" }} />
            <div className="relative">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-yellow-300 text-lg" />
              <input type="text" placeholder="Search your favorite game..."
                className="input-glass w-full rounded-2xl py-4 pl-14 pr-6 text-lg shadow-2xl"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
        </motion.div>

        {/* Trending Header */}
        <div className="text-left mb-6 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">Trending Games</h2>
            <p className="text-white/60">Paling banyak di top-up minggu ini</p>
          </div>
          <Link to="/games" className="font-semibold transition-colors hover:opacity-80"
                style={{ color: "#FFD400" }}>
            View All →
          </Link>
        </div>

        {/* Games Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4"
                 style={{ borderColor: "#FFCB00 transparent" }} />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredGames.slice(0, 8).map((game, index) => (
              <motion.div key={game.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.08 }}
                className="card-glass card-glass-hover cursor-pointer group flex flex-col items-center text-center p-6"
                onClick={() => navigate(`/topup/${game.id}`)}>

                {/* Icon */}
                <div className="w-20 h-20 mb-4 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300 group-hover:scale-110 overflow-hidden shadow-md"
                     style={{ background: "linear-gradient(135deg, rgba(255,212,0,0.25), rgba(255,140,0,0.15))",
                              border: "1px solid rgba(255,203,0,0.3)" }}>
                  {game.icon_url ? (
                    <img src={game.icon_url} alt={game.name} className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    GAME_EMOJIS[game.category] || "🎮"
                  )}
                </div>

                <h3 className="text-base font-bold text-white mb-1 group-hover:text-yellow-300 transition-colors line-clamp-1">
                  {game.name}
                </h3>
                <span className={`text-xs px-2 py-0.5 rounded-full mb-4 font-medium ${CATEGORY_COLORS[game.category] || "bg-white/10 text-white/70"}`}>
                  {game.category || "Game"}
                </span>

                <button className="btn-primary w-full py-2 text-xs opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Top Up Now
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ── Features Section ── */}
      <div className="relative border-t border-white/10 py-20 mt-8 overflow-hidden"
           style={{ background: "rgba(61, 107, 138, 0.4)", backdropFilter: "blur(20px)" }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Us?</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Kami memberikan layanan terbaik untuk memastikan pengalaman top up Anda memuaskan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <FaShoppingCart className="text-3xl" />, title: "Instant Process",
                desc: "Proses top up otomatis masuk dalam hitungan detik setelah pembayaran dikonfirmasi." },
              { icon: <FaTrophy className="text-3xl" />, title: "Best Price",
                desc: "Dapatkan harga termurah dengan diskon menarik setiap harinya untuk game favoritmu." },
              { icon: <FaUser className="text-3xl" />, title: "24/7 Support",
                desc: "Tim Customer Service kami siap membantu kapanpun jika ada kendala bertransaksi." },
            ].map(({ icon, title, desc }, i) => (
              <motion.div key={i} whileHover={{ y: -8 }}
                className="card-glass text-center p-8"
                style={{ borderTop: "3px solid #FFCB00" }}>
                <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-5 text-yellow-300"
                     style={{ background: "rgba(255,203,0,0.15)" }}>
                  {icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
