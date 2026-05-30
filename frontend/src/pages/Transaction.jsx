import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaGamepad,
} from "react-icons/fa";
import { api } from "../services/api";

const Transaction = () => {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Data transaksi dummy
    const dummyTransactions = [
      {
        id: "TRX-001A",
        game: "Mobile Legends",
        item: "86 Diamonds",
        amount: 1,
        price: 20000,
        status: "success",
        date: "16 May 2026, 10:30",
        userId: "12345678 (1234)",
      },
      {
        id: "TRX-002B",
        game: "PUBG Mobile",
        item: "325 UC",
        amount: 1,
        price: 75000,
        status: "pending",
        date: "16 May 2026, 09:15",
        userId: "876543210",
      },
      {
        id: "TRX-003C",
        game: "Free Fire",
        item: "720 Diamonds",
        amount: 1,
        price: 100000,
        status: "failed",
        date: "15 May 2026, 14:20",
        userId: "11223344",
      },
    ];

    const fetchDBTransactions = async () => {
      const storedUser = localStorage.getItem("user");
      let localTxs = [];
      try {
        localTxs = JSON.parse(localStorage.getItem("my_transactions") || "[]");
      } catch (e) {
        console.error(e);
      }

      if (storedUser) {
        try {
          const userObj = JSON.parse(storedUser);
          const dbTxs = await api.getTransaksiByUser(userObj.id);
          
          if (Array.isArray(dbTxs)) {
            // Map DB transactions to the shape expected by the UI
            const mappedDbTxs = dbTxs.map((tx) => ({
              id: tx.kode_transaksi,
              game: tx.nama_game,
              item: tx.nama_produk,
              amount: 1,
              price: tx.total_bayar,
              status: tx.status,
              date: new Date(tx.created_at).toLocaleString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              }),
              userId: tx.id_game + (tx.server_game ? ` (${tx.server_game})` : ""),
            }));

            // Merge local storage transactions and backend transactions, filtered by uniqueness of ID
            const merged = [...localTxs, ...mappedDbTxs];
            const uniqueTxs = Array.from(new Map(merged.map(item => [item.id, item])).values());
            
            setTransactions([...uniqueTxs, ...dummyTransactions]);
            return;
          }
        } catch (err) {
          console.warn("Gagal mengambil transaksi dari server:", err);
        }
      }

      setTransactions([...localTxs, ...dummyTransactions]);
    };

    fetchDBTransactions();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "success":
        return (
          <div className="badge-success flex items-center gap-1.5">
            <FaCheckCircle /> Berhasil
          </div>
        );
      case "pending":
        return (
          <div className="badge-warning flex items-center gap-1.5">
            <FaClock /> Diproses
          </div>
        );
      case "failed":
        return (
          <div className="badge-danger flex items-center gap-1.5">
            <FaTimesCircle /> Gagal
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen p-4 pb-20 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="fixed top-[20%] left-[-10%] w-[500px] h-[500px] bg-gradient-start/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-slate-400 mb-8 hover:text-white transition-colors"
        >
          <FaArrowLeft className="mr-2" /> Kembali ke Beranda
        </button>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-3">
            Riwayat <span className="text-gradient-start">Transaksi</span>
          </h1>
          <p className="text-slate-400">Pantau status pembelian top up Anda</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-10"
        >
          <div className="card-glass border-t-2 border-t-emerald-500 text-center p-4 sm:p-6">
            <p className="text-3xl font-bold text-emerald-400 mb-1">
              {transactions.filter((t) => t.status === "success").length}
            </p>
            <p className="text-slate-400 text-xs sm:text-sm font-medium">Berhasil</p>
          </div>
          <div className="card-glass border-t-2 border-t-amber-500 text-center p-4 sm:p-6">
            <p className="text-3xl font-bold text-amber-400 mb-1">
              {transactions.filter((t) => t.status === "pending").length}
            </p>
            <p className="text-slate-400 text-xs sm:text-sm font-medium">Diproses</p>
          </div>
          <div className="card-glass border-t-2 border-t-rose-500 text-center p-4 sm:p-6">
            <p className="text-3xl font-bold text-rose-400 mb-1">
              {transactions.filter((t) => t.status === "failed").length}
            </p>
            <p className="text-slate-400 text-xs sm:text-sm font-medium">Gagal</p>
          </div>
        </motion.div>

        {/* Transactions List */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {transactions.length === 0 ? (
            <div className="card-glass text-center py-16">
              <div className="w-20 h-20 mx-auto bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                <FaClock className="text-4xl text-slate-500" />
              </div>
              <p className="text-white text-lg font-bold mb-2">Belum Ada Transaksi</p>
              <p className="text-slate-400 mb-8">Anda belum melakukan top up apapun.</p>
              <button
                onClick={() => navigate("/games")}
                className="btn-primary"
              >
                Mulai Top Up Sekarang
              </button>
            </div>
          ) : (
            transactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="card-glass hover:border-white/20 transition-colors p-5 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center">
                      <FaGamepad className="text-xl text-gradient-mid" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight">
                        {transaction.game}
                      </h3>
                      <p className="text-gradient-mid font-semibold text-sm">{transaction.item}</p>
                    </div>
                  </div>
                  <div>{getStatusBadge(transaction.status)}</div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500 mb-1 text-xs uppercase tracking-wider">No. Pesanan</p>
                    <p className="text-slate-200 font-medium">{transaction.id}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1 text-xs uppercase tracking-wider">Tujuan (ID)</p>
                    <p className="text-slate-200 font-medium">{transaction.userId}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 mb-1 text-xs uppercase tracking-wider">Tanggal</p>
                    <p className="text-slate-200 font-medium">{transaction.date}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-slate-500 mb-1 text-xs uppercase tracking-wider">Total Pembayaran</p>
                    <p className="text-white font-bold text-base">
                      Rp {transaction.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Transaction;
