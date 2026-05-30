import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaSearch, FaArrowLeft, FaStar } from "react-icons/fa";
import { api } from "../services/api";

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

const GAME_EMOJIS = {
  MOBA: "⚔️", "Battle Royale": "🔫", FPS: "🎯", RPG: "🐉",
  Strategy: "🏰", Action: "💥", MMORPG: "🌍", Sandbox: "🧱", Party: "🎉",
};

const CATEGORY_COLORS = {
  MOBA:            "bg-blue-400/20 text-blue-100",
  "Battle Royale": "bg-orange-400/20 text-orange-100",
  FPS:             "bg-red-400/20 text-red-100",
  RPG:             "bg-purple-400/20 text-purple-100",
  Strategy:        "bg-teal-400/20 text-teal-100",
  Action:          "bg-pink-400/20 text-pink-100",
  MMORPG:          "bg-green-400/20 text-green-100",
  Sandbox:         "bg-yellow-400/20 text-yellow-100",
  Party:           "bg-cyan-400/20 text-cyan-100",
};

const CATEGORIES = ["Semua", "MOBA", "Battle Royale", "FPS", "RPG", "Strategy", "Action", "MMORPG", "Sandbox", "Party"];

const Games = () => {
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchGames(); }, []);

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

  const filteredGames = games.filter((game) => {
    const matchSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = activeCategory === "Semua" || game.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen p-4 pb-20 relative overflow-hidden">
      {/* Glow blobs */}
      <div className="fixed top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
           style={{ background: "rgba(255,203,0,0.1)" }} />
      <div className="fixed bottom-[-10%] left-[-5%] w-[350px] h-[350px] rounded-full blur-[100px] pointer-events-none"
           style={{ background: "rgba(255,140,0,0.08)" }} />
      <FaStar className="fixed top-20 left-10 text-yellow-300/20 text-5xl animate-star pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Back */}
        <button onClick={() => navigate("/")}
          className="flex items-center text-white/70 mb-8 hover:text-yellow-300 transition-colors gap-2">
          <FaArrowLeft /> Kembali ke Beranda
        </button>

        {/* Header */}
        <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 drop-shadow-lg">
            Daftar <span style={{ WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text",
                                  backgroundImage: "linear-gradient(90deg,#FFD400,#FF8C00)",
                                  backgroundClip: "text" }}>Game</span>
          </h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            Temukan game favoritmu dan nikmati kemudahan top up dengan harga terbaik
          </p>
          <p className="text-yellow-300/80 font-semibold mt-2 text-sm">
            {games.length} game tersedia
          </p>
        </motion.div>

        {/* Search */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }} className="max-w-xl mx-auto mb-6">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-500"
                 style={{ background: "linear-gradient(90deg,#FFD400,#FF8C00)" }} />
            <div className="relative">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-yellow-300" />
              <input type="text" placeholder="Cari game favorit..."
                className="input-glass w-full rounded-xl py-4 pl-14 pr-6 shadow-xl"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "text-gray-900 shadow-lg scale-105"
                  : "text-white/80 hover:text-white hover:scale-105"
              }`}
              style={activeCategory === cat
                ? { background: "linear-gradient(90deg,#FFD400,#FF8C00)" }
                : { background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Games Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4"
                 style={{ borderColor: "#FFCB00 transparent" }} />
          </div>
        ) : filteredGames.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🎮</p>
            <p className="text-white/60 text-lg">Game tidak ditemukan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredGames.map((game, index) => (
              <motion.div key={game.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.04 }}
                className="card-glass card-glass-hover cursor-pointer text-center group p-5 flex flex-col items-center"
                onClick={() => navigate(`/topup/${game.id}`)}>

                {/* Icon */}
                <div className="w-[72px] h-[72px] mb-4 rounded-2xl flex items-center justify-center text-3xl overflow-hidden
                                transition-all duration-300 group-hover:scale-110 shadow-md"
                     style={{ background: "linear-gradient(135deg, rgba(255,212,0,0.2), rgba(255,140,0,0.12))",
                              border: "1px solid rgba(255,203,0,0.25)" }}>
                  {game.icon_url ? (
                    <img src={game.icon_url} alt={game.name} className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    GAME_EMOJIS[game.category] || "🎮"
                  )}
                </div>

                <h3 className="text-sm font-bold text-white mb-1 group-hover:text-yellow-300 transition-colors line-clamp-2 leading-tight">
                  {game.name}
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full mb-4 font-medium ${CATEGORY_COLORS[game.category] || "bg-white/10 text-white/70"}`}>
                  {game.category || "Game"}
                </span>

                <button className="btn-primary w-full py-2 text-xs opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Top Up
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Games;
