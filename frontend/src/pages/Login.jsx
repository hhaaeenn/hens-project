import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaGamepad, FaArrowLeft } from "react-icons/fa";
import Swal from "sweetalert2";
import { api } from "../services/api";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.login(formData.email, formData.password);
      if (res.token) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify(res.user));
        
        Swal.fire({
          title: "Berhasil Login!",
          text: `Selamat datang kembali, ${res.user.nama}!`,
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
          background: '#0f172a',
          color: '#fff',
          iconColor: '#34d399'
        });
        navigate("/");
      } else {
        Swal.fire({
          title: "Gagal Login",
          text: res.message || "Email atau password salah!",
          icon: "error",
          background: '#0f172a',
          color: '#fff'
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Error",
        text: "Terjadi kesalahan koneksi server. Silakan coba lagi.",
        icon: "error",
        background: '#0f172a',
        color: '#fff'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-start/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-gradient-end/20 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card-glass w-full max-w-md p-8 sm:p-10 relative z-10"
      >
        <button
          onClick={() => navigate("/")}
          className="text-slate-400 mb-8 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <FaArrowLeft /> Kembali
        </button>

        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-800 border border-white/10 shadow-[0_0_20px_rgba(168,85,247,0.3)] mb-6">
            <FaGamepad className="text-3xl text-gradient-mid" />
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-2">Welcome Back</h2>
          <p className="text-slate-400 text-sm">Masuk ke akun HAENS.UP kamu</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Email Address</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaEnvelope className="text-slate-500 group-focus-within:text-gradient-mid transition-colors" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-glass pl-11"
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 mb-2 text-sm font-medium">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaLock className="text-slate-500 group-focus-within:text-gradient-mid transition-colors" />
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-glass pl-11"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 text-base mt-4 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_20px_-10px_rgba(168,85,247,0.5)]"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="text-center text-slate-400 mt-8 text-sm">
          Belum punya akun?{" "}
          <Link to="/register" className="text-gradient-mid font-semibold hover:text-gradient-start transition-colors">
            Daftar Sekarang
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
