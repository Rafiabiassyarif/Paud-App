import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, User, Lock, CheckCircle2 } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Branding / Info */}
        <div className="md:w-1/2 bg-gradient-to-br from-primary to-blue-600 p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4" />
          
          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-12">
              <ArrowLeft size={20} />
              <span className="font-medium text-sm">Kembali ke Beranda</span>
            </Link>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white text-primary rounded-xl flex items-center justify-center font-heading font-bold text-xl shadow-lg">
                P
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight">
                PAUD<span className="text-teal-300">.app</span>
              </span>
            </div>
            
            <h1 className="text-3xl font-bold font-heading mb-4 leading-tight">
              Sistem Informasi<br />Manajemen PAUD
            </h1>
            <p className="text-blue-100 mb-8">
              Kelola data siswa, pembayaran SPP, presensi, dan e-raport dalam satu platform terintegrasi.
            </p>
          </div>
          
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-teal-300" />
              <span className="text-sm font-medium">Aman & Terenkripsi</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 size={18} className="text-teal-300" />
              <span className="text-sm font-medium">Data Real-time</span>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="md:w-1/2 p-10 md:p-14">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-2 font-heading">Selamat Datang 👋</h2>
            <p className="text-slate-500 mb-8 text-sm">Silakan masuk ke akun PAUD.app Anda.</p>
            
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Aplikasi Demo PAUD berjalan. (Ini adalah simulasi, dashboard belum disertakan sesuai permintaan.)"); }}>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email / Username</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-sm"
                    placeholder="Masukkan email atau username"
                    required
                  />
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <a href="#" className="text-xs font-medium text-primary hover:text-blue-700">Lupa password?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-slate-400" />
                  </div>
                  <input 
                    type="password" 
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              
              <div className="flex items-center">
                <input 
                  id="remember-me" 
                  name="remember-me" 
                  type="checkbox" 
                  className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                  Ingat saya
                </label>
              </div>
              
              <button 
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors mt-6"
              >
                Masuk ke Aplikasi
              </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Belum memiliki akun lembaga PAUD? <br />
                <a href="#" className="font-medium text-primary hover:text-blue-700">Daftar sekarang</a>
              </p>
            </div>
          </motion.div>
        </div>
        
      </div>
    </div>
  );
}
