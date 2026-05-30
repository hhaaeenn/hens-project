import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaGamepad, FaUser, FaMoneyBillWave, FaCheckCircle, FaClock, FaCopy, FaSpinner, FaQrcode } from "react-icons/fa";
import Swal from "sweetalert2";
import { api } from "../services/api";

const TopUp = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  
  const [game, setGame] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [userId, setUserId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const [paymentMethods, setPaymentMethods] = useState([]);

  // Simulated Payment State
  const [activeInvoice, setActiveInvoice] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [verificationStep, setVerificationStep] = useState(0);

  // Ikon berdasarkan nama metode pembayaran
  const getPaymentIcon = (name) => {
    const icons = { DANA: "🔵", OVO: "🟣", GoPay: "🟢", QRIS: "📱", "Transfer BCA": "🏦", Indomaret: "🏪" };
    return icons[name] || "💳";
  };

  const getPaymentLogoUrl = (name) => {
    const logos = {
      "DANA": "https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg",
      "OVO": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/E-Wallet/OVO.png",
      "GoPay": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/E-Wallet/Gopay.png",
      "QRIS": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/E-Wallet/QRIS.png",
      "ShopeePay": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/E-Wallet/Shopeepay.png",
      "LinkAja": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/E-Wallet/Linkaja.png",
      "Transfer BCA": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/Bank/BCA.png",
      "Transfer BNI": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/Bank/BNI.png",
      "Transfer BRI": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/Bank/BRI.png",
      "Transfer Mandiri": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/Bank/Mandiri.png",
      "Alfamart": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/Retail/Alfamart.png",
      "Indomaret": "https://cdn.jsdelivr.net/gh/Adekabang/indonesia-logo-library@main/Payment%20Channel/Retail/Indomaret.png"
    };
    return logos[name] || null;
  };

  useEffect(() => {
    fetchGameDetails();
  }, [gameId]);

  const fetchGameDetails = async () => {
    try {
      const mockGame = { id: gameId, name: `Game ${gameId}`, category: "Mobile Game" };
      const mockProducts = [
        { id: 101, name: "3 Diamonds", price: 1000, jumlah_diamond: 3, bonus: "Hemat" },
        { id: 102, name: "12 Diamonds", price: 3000, jumlah_diamond: 12, bonus: "Populer" },
        { id: 103, name: "50 Diamonds", price: 12000, jumlah_diamond: 50 },
        { id: 1, name: "86 Diamonds", price: 20000, jumlah_diamond: 86 },
        { id: 2, name: "172 Diamonds", price: 40000, jumlah_diamond: 172 },
        { id: 3, name: "257 Diamonds", price: 60000, jumlah_diamond: 257 },
        { id: 4, name: "344 Diamonds", price: 80000, jumlah_diamond: 344 },
        { id: 5, name: "429 Diamonds", price: 100000, jumlah_diamond: 429 },
        { id: 6, name: "514 Diamonds", price: 120000, jumlah_diamond: 514 },
      ];
      const mockPayment = [
        { id: 1, name: "QRIS", tipe: "ewallet" },
        { id: 2, name: "GoPay", tipe: "ewallet" },
        { id: 3, name: "DANA", tipe: "ewallet" },
        { id: 4, name: "OVO", tipe: "ewallet" },
      ];

      try {
        const [gameData, productsData, paymentData] = await Promise.all([
          api.getGame(gameId),
          api.getProducts(gameId),
          api.getPaymentMethods(),
        ]);
        setGame(gameData || mockGame);
        setProducts(productsData && productsData.length > 0 ? productsData : mockProducts);
        setPaymentMethods(paymentData && paymentData.length > 0 ? paymentData : mockPayment);
      } catch (err) {
        console.warn("Backend fetch failed, using mock data", err);
        setGame(mockGame);
        setProducts(mockProducts);
        setPaymentMethods(mockPayment);
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Countdown Timer Effect ──────────────────────
  useEffect(() => {
    if (!activeInvoice || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setActiveInvoice(null);
          Swal.fire("Waktu Habis", "Batas waktu pembayaran telah habis. Transaksi dibatalkan.", "error");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [activeInvoice, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVerifyPayment = async () => {
    setIsVerifying(true);
    setVerificationStep(0);
    
    // Step 0: Mutation check (1s)
    setTimeout(() => {
      setVerificationStep(1);
    }, 1000);
    
    // Step 1: Matching transaction (2s)
    setTimeout(() => {
      setVerificationStep(2);
    }, 2000);
    
    // Step 2: Success & Save (3.2s)
    setTimeout(async () => {
      try {
        const storedUser = localStorage.getItem("user");
        let user_id = null;
        if (storedUser) {
          try {
            user_id = JSON.parse(storedUser).id;
          } catch (e) {
            console.error("Gagal membaca user ID:", e);
          }
        }

        await api.createTransaksi({
          user_id: user_id,
          produk_id: activeInvoice.productId,
          id_game: activeInvoice.userIdValue,
          server_game: activeInvoice.zoneIdValue || null,
          metode_pembayaran: activeInvoice.paymentMethod,
          total_bayar: activeInvoice.totalPrice,
        });
      } catch (err) {
        console.warn("Gagal menyimpan transaksi ke server:", err);
      }

      // Save transaction locally to history
      const newTx = {
        id: activeInvoice.id,
        game: activeInvoice.gameName,
        item: activeInvoice.itemName,
        amount: 1,
        price: activeInvoice.totalPrice,
        status: "success", // mark verified as success!
        date: new Date().toLocaleString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }),
        userId: activeInvoice.userId,
      };

      try {
        const localTxs = JSON.parse(localStorage.getItem("my_transactions") || "[]");
        localTxs.unshift(newTx);
        localStorage.setItem("my_transactions", JSON.stringify(localTxs));
      } catch (e) {
        console.error("Local storage error:", e);
      }

      setIsVerifying(false);
      setActiveInvoice(null);
      
      Swal.fire({
        title: "Pembayaran Berhasil!",
        text: "Top Up Game Anda telah terverifikasi dan sukses diproses.",
        icon: "success",
        confirmButtonColor: "#a855f7"
      }).then(() => {
        navigate("/transactions");
      });
    }, 3200);
  };

  const handleCheckout = () => {
    if (!userId) {
      Swal.fire("Oops!", "Silakan masukkan User ID terlebih dahulu", "warning");
      return;
    }
    const needsZoneId = game?.name?.toLowerCase().includes("mobile legends");
    if (needsZoneId && !zoneId) {
      Swal.fire("Oops!", "Silakan masukkan Zone ID terlebih dahulu", "warning");
      return;
    }
    if (!selectedProduct) {
      Swal.fire("Oops!", "Silakan pilih nominal top up", "warning");
      return;
    }
    if (!selectedPayment) {
      Swal.fire("Oops!", "Silakan pilih metode pembayaran", "warning");
      return;
    }

    const selectedMethod = paymentMethods.find((p) => p.id === selectedPayment);

    Swal.fire({
      title: "Konfirmasi Pembelian",
      html: `
        <div class="text-left">
          <p><strong>Game:</strong> ${game?.name}</p>
          <p><strong>User ID:</strong> ${userId} ${zoneId ? `(${zoneId})` : ""}</p>
          <p><strong>Item:</strong> ${selectedProduct.name}</p>
          <p><strong>Harga:</strong> Rp ${selectedProduct.price.toLocaleString()}</p>
          <p><strong>Pembayaran:</strong> ${selectedMethod?.name || "-"}</p>
        </div>
      `,
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#a855f7",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Beli Sekarang",
      cancelButtonText: "Batal"
    }).then((result) => {
      if (result.isConfirmed) {
        setTimeLeft(300); // 5 mins
        setActiveInvoice({
          id: "TRX-" + Date.now().toString(36).toUpperCase(),
          gameName: game?.name || "Game",
          itemName: selectedProduct.name,
          productId: selectedProduct.id,
          userIdValue: userId,
          zoneIdValue: zoneId || null,
          totalPrice: selectedProduct.price,
          paymentMethod: selectedMethod?.name || "-",
          userId: userId + (zoneId ? ` (${zoneId})` : ""),
        });
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gradient-start"></div>
      </div>
    );
  }

  const needsZoneId = game?.name?.toLowerCase().includes("mobile legends");

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="container mx-auto max-w-5xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-slate-300 mb-6 hover:text-gradient-start transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Kembali
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar Info */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="card-glass sticky top-4"
            >
              <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-gradient-to-r from-gradient-start to-gradient-end p-1 shadow-[0_0_30px_rgba(168,85,247,0.3)] animate-pulse-glow overflow-hidden">
                <div className="w-full h-full rounded-[22px] bg-slate-900 flex items-center justify-center overflow-hidden">
                  {game?.icon_url ? (
                    <img src={game.icon_url} alt={game.name} className="w-full h-full object-cover rounded-[22px]" />
                  ) : (
                    <FaGamepad className="text-5xl text-white" />
                  )}
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center text-white mb-2">{game?.name}</h2>
              <p className="text-center text-slate-400 mb-6">{game?.category || 'Top Up Instant'}</p>
              
              <div className="space-y-4 text-sm text-slate-300">
                <p className="flex items-start">
                  <FaCheckCircle className="text-emerald-400 mt-1 mr-2 flex-shrink-0" />
                  <span>Proses Otomatis 1 Detik</span>
                </p>
                <p className="flex items-start">
                  <FaCheckCircle className="text-emerald-400 mt-1 mr-2 flex-shrink-0" />
                  <span>Layanan 24/7 Non-Stop</span>
                </p>
                <p className="flex items-start">
                  <FaCheckCircle className="text-emerald-400 mt-1 mr-2 flex-shrink-0" />
                  <span>Harga Termurah se-Indonesia</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. Masukkan User ID */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="card-glass"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center font-bold text-white">1</div>
                <h3 className="text-xl font-bold text-white">Masukkan Data Akun</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={needsZoneId ? "" : "md:col-span-2"}>
                  <label className="block text-slate-300 mb-2 text-sm">
                    {game?.name?.toLowerCase().includes("clash of clans") || game?.name?.toLowerCase().includes("clash royale") || game?.name?.toLowerCase().includes("brawl stars")
                      ? "Player Tag"
                      : "User ID"}
                  </label>
                  <div className="relative">
                    <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      className="input-glass pl-11"
                      placeholder={game?.name?.toLowerCase().includes("clash of clans") || game?.name?.toLowerCase().includes("clash royale") || game?.name?.toLowerCase().includes("brawl stars") ? "Masukkan Player Tag (contoh: #9QLURYY9)" : "Masukkan User ID"}
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                    />
                  </div>
                </div>
                {needsZoneId && (
                  <div>
                    <label className="block text-slate-300 mb-2 text-sm">Zone ID (Opsional)</label>
                    <input
                      type="text"
                      className="input-glass"
                      placeholder="Masukkan Zone ID"
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                    />
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-3">
                {game?.name?.toLowerCase().includes("clash of clans") || game?.name?.toLowerCase().includes("clash royale") || game?.name?.toLowerCase().includes("brawl stars")
                  ? "*Untuk mengetahui Player Tag Anda, silakan klik menu profile/nama akun Anda di bagian kiri atas game."
                  : "*Untuk mengetahui User ID Anda, silakan klik menu profile dibagian kiri atas pada menu utama game."}
              </p>
            </motion.div>

            {/* 2. Pilih Item */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="card-glass"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center font-bold text-white">2</div>
                <h3 className="text-xl font-bold text-white">Pilih Nominal Top Up</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className={selectedProduct?.id === product.id ? "keycap-item-selected" : "keycap-item"}
                  >
                    {selectedProduct?.id === product.id && (
                      <div className="absolute top-0 right-0 bg-yellow-500 text-gray-900 text-[10px] px-2 py-0.5 rounded-bl-lg font-extrabold shadow-sm z-10">
                        DIPILIH
                      </div>
                    )}
                    <h4 className="font-bold text-white mb-1 text-base">{product.name}</h4>
                    <p className="text-yellow-400 font-bold text-sm">Rp {product.price.toLocaleString()}</p>
                    {product.bonus && (
                      <p className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/25 px-1.5 py-0.5 rounded-md mt-2 w-max font-semibold">{product.bonus}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 3. Pilih Pembayaran */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="card-glass"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end flex items-center justify-center font-bold text-white">3</div>
                <h3 className="text-xl font-bold text-white">Pilih Metode Pembayaran</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`flex items-center justify-between ${
                      selectedPayment === method.id ? "keycap-item-selected" : "keycap-item"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {getPaymentLogoUrl(method.name) ? (
                        <div className="w-14 h-9 flex items-center justify-center bg-white rounded-lg p-1.5 overflow-hidden border border-slate-700 shadow-inner">
                          <img 
                            src={getPaymentLogoUrl(method.name)} 
                            alt={method.name} 
                            className="w-full h-full object-contain filter drop-shadow-sm"
                          />
                        </div>
                      ) : (
                        <span className="text-2xl">{getPaymentIcon(method.name)}</span>
                      )}
                      <div>
                        <h4 className="font-bold text-white">{method.name}</h4>
                        <p className="text-xs text-slate-400 capitalize">{method.tipe}</p>
                      </div>
                    </div>
                    {selectedProduct && selectedPayment === method.id && (
                      <p className="font-extrabold text-yellow-400">
                        Rp {selectedProduct.price.toLocaleString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 4. Checkout */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex justify-end"
            >
              <button
                onClick={handleCheckout}
                className="btn-primary w-full md:w-auto text-lg px-12 py-4 flex items-center justify-center gap-3"
              >
                <FaMoneyBillWave />
                Beli Sekarang
              </button>
            </motion.div>

        {/* Invoice Modal Overlay */}
        <AnimatePresence>
          {activeInvoice && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-900/90 border border-white/10 rounded-3xl max-w-md w-full p-6 shadow-[0_0_50px_rgba(168,85,247,0.2)] relative overflow-hidden text-left"
              >
                {/* Glowing neon top bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gradient-start to-gradient-end" />

                {isVerifying ? (
                  /* SIMULATED VERIFICATION VIEW */
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                    <FaSpinner className="text-6xl text-gradient-start animate-spin text-purple-500" />
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">Memverifikasi Pembayaran</h3>
                      <div className="h-2 w-48 bg-slate-800 rounded-full mx-auto overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-gradient-start to-gradient-end rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]" 
                          style={{ width: verificationStep === 0 ? "33%" : verificationStep === 1 ? "66%" : "100%" }} 
                        />
                      </div>
                    </div>
                    <p className="text-slate-300 font-medium">
                      {verificationStep === 0 && "Mencari mutasi rekening..."}
                      {verificationStep === 1 && "Mencocokkan nominal transaksi..."}
                      {verificationStep === 2 && "Pembayaran terverifikasi! Memproses..."}
                    </p>
                    <p className="text-xs text-slate-500 animate-pulse">Mohon jangan menutup halaman ini</p>
                  </div>
                ) : (
                  /* PAYMENT DETAILS VIEW */
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-wide">HAENS.UP</h3>
                        <p className="text-[10px] font-mono text-slate-400">{activeInvoice.id}</p>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold animate-pulse flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                        Menunggu Pembayaran
                      </div>
                    </div>

                    {/* Countdown Timer */}
                    <div className="flex items-center justify-center gap-3 bg-red-500/10 border border-red-500/20 py-3 rounded-2xl text-red-400">
                      <FaClock className="text-xl animate-pulse" />
                      <div className="text-center font-mono text-xl font-bold tracking-wider">
                        Selesaikan dalam: {formatTime(timeLeft)}
                      </div>
                    </div>

                    {/* Details Table */}
                    <div className="bg-slate-950/50 border border-white/5 rounded-2xl p-4 space-y-2.5 text-sm text-slate-300">
                      <div className="flex justify-between">
                        <span>Game:</span>
                        <span className="font-bold text-white">{activeInvoice.gameName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>User ID:</span>
                        <span className="font-bold text-white">{activeInvoice.userId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Item:</span>
                        <span className="font-bold text-white">{activeInvoice.itemName}</span>
                      </div>
                      <div className="flex justify-between border-t border-white/10 pt-2.5 mt-2">
                        <span className="font-semibold">Total Bayar:</span>
                        <span className="font-extrabold text-lg text-gradient-mid text-purple-400">
                          Rp {activeInvoice.totalPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Dynamic QR Code/Virtual Account Block */}
                    <div className="text-center space-y-4">
                      {activeInvoice.paymentMethod.toLowerCase().includes("transfer") || activeInvoice.paymentMethod.toLowerCase().includes("bca") ? (
                        /* Virtual Account / Bank Transfer */
                        <div className="bg-slate-950/80 border border-white/5 rounded-2xl p-5 space-y-3">
                          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Nomor Rekening / Virtual Account</p>
                          <div className="flex items-center justify-center gap-3 bg-slate-900 border border-white/10 rounded-xl py-3 px-4">
                            <span className="font-mono text-xl font-bold text-white tracking-widest">8293710892738</span>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText("8293710892738");
                                Swal.fire({ title: "Disalin!", text: "Nomor rekening berhasil disalin", icon: "success", timer: 1000, showConfirmButton: false });
                              }}
                              className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                              title="Salin Nomor"
                            >
                              <FaCopy />
                            </button>
                          </div>
                          <p className="text-xs text-slate-400">Silakan transfer tepat sebesar <strong className="text-white">Rp {activeInvoice.totalPrice.toLocaleString()}</strong></p>
                        </div>
                      ) : (
                        /* QRIS / E-Wallet QR Code */
                        <div className="bg-slate-950/80 border border-white/5 rounded-2xl p-5 space-y-4 flex flex-col items-center">
                          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Scan QRIS untuk membayar</p>
                          <div className="p-3 bg-white rounded-2xl shadow-lg border-2 border-gradient-start relative overflow-hidden">
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=HAENSUP-INVOICE-${activeInvoice.id}`}
                              alt="QRIS QR Code"
                              className="w-44 h-44 object-contain"
                            />
                          </div>
                          <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
                            <FaQrcode className="text-gradient-start text-purple-400" /> Support GoPay, DANA, OVO, ShopeePay
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Interactive Action Buttons */}
                    <div className="space-y-2 pt-2">
                      <button
                        onClick={handleVerifyPayment}
                        className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)] text-base font-bold"
                      >
                        Saya Sudah Bayar
                      </button>
                      <button
                        onClick={() => {
                          Swal.fire({
                            title: "Batalkan Transaksi?",
                            text: "Apakah Anda yakin ingin membatalkan top up ini?",
                            icon: "warning",
                            showCancelButton: true,
                            confirmButtonColor: "#ef4444",
                            cancelButtonColor: "#a855f7",
                            confirmButtonText: "Ya, Batalkan",
                            cancelButtonText: "Kembali"
                          }).then((r) => {
                            if (r.isConfirmed) {
                              setActiveInvoice(null);
                            }
                          });
                        }}
                        className="w-full py-3 border border-white/10 hover:border-red-500/30 hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-all rounded-xl text-sm font-semibold"
                      >
                        Batalkan Transaksi
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUp;
