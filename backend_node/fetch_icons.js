const fs = require("fs");
const path = require("path");

const GAMES_LIST = [
  { name: "mobile_legends", packageId: "com.mobile.legends" },
  { name: "pubg_mobile", packageId: "com.tencent.ig" },
  { name: "free_fire", packageId: "com.dts.freefireth" },
  { name: "genshin_impact", packageId: "com.miHoYo.GenshinImpact" },
  { name: "honkai_star_rail", packageId: "com.HoYoverse.hkrpgoversea" },
  { name: "call_of_duty_mobile", packageId: "com.activision.callofduty.shooter" },
  { name: "arena_of_valor", packageId: "com.garena.game.kgid" },
  { name: "wild_rift", packageId: "com.riotgames.league.wildrift" },
  { name: "clash_of_clans", packageId: "com.supercell.clashofclans" },
  { name: "clash_royale", packageId: "com.supercell.clashroyale" },
  { name: "brawl_stars", packageId: "com.supercell.brawlstars" },
  { name: "pokemon_unite", packageId: "jp.pokemon.pokemonunite" },
  { name: "roblox", packageId: "com.roblox.client" },
  { name: "ragnarok_m", packageId: "com.gravity.romg" },
  { name: "rise_of_kingdoms", packageId: "com.lilithgame.roc.gp" },
  { name: "tower_of_fantasy", packageId: "com.levelinfinite.hotta.gp" },
  { name: "stumble_guys", packageId: "com.kitkagames.fallbuddies" },
  { name: "one_piece_bounty", packageId: "com.bandainamcoent.opbrww" }
];

// PC / Non-Play Store game icons fallbacks
const SPECIAL_GAMES = {
  valorant: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Valorant_logo_-_V_ONLY.png/256px-Valorant_logo_-_V_ONLY.png",
  fortnite: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Fortnite_F_character_logo.png/256px-Fortnite_F_character_logo.png"
};

// Target directory in frontend public folder
const TARGET_DIR = path.join(__dirname, "..", "frontend", "public", "games");

// Ensure the directory exists
if (!fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
}

async function downloadImage(url, destPath) {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
      }
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(destPath, buffer);
    return true;
  } catch (err) {
    console.error(`❌ Gagal mengunduh gambar ke ${destPath}:`, err.message);
    return false;
  }
}

async function getPlayStoreIcon(packageId) {
  try {
    const playStoreUrl = `https://play.google.com/store/apps/details?id=${packageId}&hl=id`;
    const res = await fetch(playStoreUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
      }
    });
    if (!res.ok) return null;
    const html = await res.text();
    
    // Extract og:image content using regex
    const ogImageMatch = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i) || 
                         html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
                         
    if (ogImageMatch && ogImageMatch[1]) {
      // Return high resolution version by stripping size parameters
      return ogImageMatch[1].replace(/=s\d+.*$/, "=s256"); // clean 256x256 resolution
    }
    return null;
  } catch (err) {
    console.error(`❌ Gagal mencari icon Play Store untuk ${packageId}:`, err.message);
    return null;
  }
}

async function main() {
  console.log("🚀 Memulai pengunduhan icon game asli secara lokal...");

  // 1. Download regular Play Store games
  for (const game of GAMES_LIST) {
    const destPath = path.join(TARGET_DIR, `${game.name}.png`);
    console.log(`🔍 Mencari icon untuk: ${game.name}...`);
    
    const iconUrl = await getPlayStoreIcon(game.packageId);
    if (iconUrl) {
      console.log(`📥 Mengunduh icon dari Google Play: ${iconUrl}`);
      const success = await downloadImage(iconUrl, destPath);
      if (success) {
        console.log(`✅ Berhasil mengunduh icon: ${game.name}.png`);
      }
    } else {
      console.log(`⚠️ Tidak menemukan icon Play Store untuk ${game.name}, mencoba fallback default...`);
      // Fallback to a placeholder or category generic
    }
  }

  // 2. Download special games (PC games)
  for (const [name, url] of Object.entries(SPECIAL_GAMES)) {
    const destPath = path.join(TARGET_DIR, `${name}.png`);
    console.log(`📥 Mengunduh icon khusus: ${name} dari ${url}...`);
    const success = await downloadImage(url, destPath);
    if (success) {
      console.log(`✅ Berhasil mengunduh icon khusus: ${name}.png`);
    }
  }

  console.log("\n🎉 Seluruh proses pengunduhan selesai! Gambar game kini tersimpan secara lokal.");
}

main();
