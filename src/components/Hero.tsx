import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '../lib/animations';
import { CheckCircle2, ChevronRight, Calendar, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4">
        <div className="w-[500px] h-[500px] rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.h1 variants={fadeInUp} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight mb-6 text-foreground">
              Koleksi Aplikasi Solusi & Edukasi PAUD Terbaik
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              PAUDapp menghadirkan berbagai aplikasi interaktif dan edukatif yang dirancang khusus untuk mendukung perkembangan serta pembelajaran anak usia dini secara menyenangkan.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a href="#solutions" className="bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
                Lihat Solusi <ChevronRight size={18} />
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Visual / Playful Design */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto z-10 mt-10 lg:mt-0">
              {/* Organic Animated Background Blobs */}
              <motion.div 
                animate={{ rotate: 360, borderRadius: ["40% 60% 70% 30%", "30% 70% 50% 50%", "60% 40% 30% 70%", "40% 60% 70% 30%"] }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-tr from-cyan-300/40 to-primary/20 opacity-80"
              ></motion.div>
              <motion.div 
                animate={{ rotate: -360, borderRadius: ["60% 40% 30% 70%", "30% 70% 50% 50%", "40% 60% 70% 30%", "60% 40% 30% 70%"] }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="absolute inset-2 bg-white/60 backdrop-blur-xl shadow-2xl border border-white/50 flex items-center justify-center overflow-hidden"
              >
                {/* Colorful inner glows */}
                <div className="absolute top-4 right-8 w-40 h-40 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60"></div>
                <div className="absolute bottom-8 left-4 w-40 h-40 bg-yellow-200 rounded-full mix-blend-multiply filter blur-2xl opacity-60"></div>
                
                {/* Central Playful Icon */}
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="w-36 h-36 bg-gradient-to-br from-primary to-cyan-500 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-primary/30 rotate-12 hover:rotate-0 transition-transform duration-500 relative z-10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.952.151-1.33.53-.381.381-.602.863-.53 1.33a.98.98 0 0 1-.276.837l-1.61 1.61c-.94.94-2.46.94-3.408 0l-1.568-1.568a1.264 1.264 0 0 0-.878-.289 1.96 1.96 0 0 1-2.146-2.146 1.264 1.264 0 0 0-.289-.878l-1.568-1.568c-.94-.94-.94-2.46 0-3.408l1.611-1.611a.98.98 0 0 1 .837-.276c.47.07.952-.151 1.33-.53.381-.381.602-.863.53-1.33a.98.98 0 0 1 .276-.837l1.61-1.61c.94-.94 2.46-.94 3.408 0l1.568 1.568c.23.23.556.338.878.289a1.96 1.96 0 0 1 2.146 2.146z"></path><path d="M10 14h.01"></path><path d="M14 10h.01"></path><path d="M10 10h.01"></path><path d="M14 14h.01"></path></svg>
                </motion.div>
              </motion.div>

              {/* Floating Educational Tags */}
              <motion.div 
                animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }} 
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="absolute -left-6 top-16 bg-white p-3 pr-5 rounded-2xl shadow-xl border border-slate-100 z-20 flex items-center gap-3 rounded-bl-sm"
              >
                <div className="w-12 h-12 bg-pink-100 text-pink-500 rounded-xl flex items-center justify-center shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Bermain Cerdas</p>
                  <p className="text-sm font-extrabold text-slate-700">Interaktif</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 12, 0], rotate: [2, -2, 2] }} 
                transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 1 }}
                className="absolute -right-8 bottom-32 bg-white p-3 pr-5 rounded-2xl shadow-xl border border-slate-100 z-20 flex items-center gap-3 rounded-tr-sm"
              >
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Belajar Seru</p>
                  <p className="text-sm font-extrabold text-slate-700">Sangat Asyik!</p>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }} 
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
                className="absolute left-16 -bottom-6 bg-white p-3 pr-5 rounded-2xl shadow-xl border border-slate-100 z-20 flex items-center gap-3 rounded-br-sm"
              >
                <div className="w-12 h-12 bg-emerald-100 text-emerald-500 rounded-xl flex items-center justify-center shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Ramah Anak</p>
                  <p className="text-sm font-extrabold text-slate-700">Aman 100%</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
