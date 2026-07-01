import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '../lib/animations';
import { ExternalLink, Gamepad2, GraduationCap, Shapes, Puzzle } from 'lucide-react';

export default function Ecosystem() {
  const apps = [
    {
      name: "KhoirQuest",
      desc: "Game edukasi interaktif yang menyenangkan untuk anak usia dini.",
      url: "https://khoirquest.paud.app/",
      isNew: true,
      icon: <Gamepad2 size={24} />,
      color: "bg-blue-50 border-blue-100",
      textColor: "text-blue-600"
    },
    {
      name: "PAUDPEDIA",
      desc: "Aplikasi dan ruang belajar resmi dari Kemdikbud untuk PAUD.",
      url: "https://paudpedia.kemdikbud.go.id/",
      isNew: false,
      icon: <GraduationCap size={24} />,
      color: "bg-emerald-50 border-emerald-100",
      textColor: "text-emerald-600"
    },
    {
      name: "Marbel Belajar",
      desc: "Seri aplikasi edukasi dan bermain anak terpopuler.",
      url: "https://www.educastudio.com/marbel",
      isNew: false,
      icon: <Shapes size={24} />,
      color: "bg-amber-50 border-amber-100",
      textColor: "text-amber-600"
    },
    {
      name: "ICANDO",
      desc: "Platform pendidikan berbasis game untuk anak PAUD.",
      url: "https://icando.co.id/",
      isNew: false,
      icon: <Puzzle size={24} />,
      color: "bg-purple-50 border-purple-100",
      textColor: "text-purple-600"
    }
  ];

  return (
    <section id="ecosystem" className="py-24 bg-slate-50 relative border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Ekosistem & Rekomendasi</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Aplikasi PAUD Pilihan
          </h2>
          <p className="text-lg text-slate-600">
            Selain sistem manajemen, jelajahi juga berbagai produk dan aplikasi pendukung pembelajaran anak yang direkomendasikan.
          </p>
        </motion.div>

        <motion.div 
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {apps.map((app, index) => (
            <motion.a 
              key={index}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl border transition-shadow hover:shadow-lg flex flex-col h-full bg-white relative overflow-hidden group ${app.isNew ? 'ring-2 ring-primary/20 ring-offset-2 border-transparent' : 'border-slate-200'}`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-20 transition-transform duration-500 group-hover:scale-110 ${app.color}`}></div>
              
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${app.color} ${app.textColor} shadow-sm relative z-10`}>
                  {app.icon}
                </div>
                {app.isNew && (
                  <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider relative z-10">Baru</span>
                )}
              </div>
              
              <h3 className="font-bold text-xl text-slate-900 mb-3 relative z-10">
                {app.name}
              </h3>
              <p className="text-slate-600 text-sm flex-grow mb-8 relative z-10">
                {app.desc}
              </p>
              
              <div className="flex items-center text-primary font-semibold text-sm gap-2 mt-auto relative z-10 group-hover:gap-3 transition-all">
                Kunjungi Situs <ExternalLink size={16} />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
