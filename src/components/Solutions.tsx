import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '../lib/animations';
import { Users, CreditCard, CalendarCheck, BookOpen, Smartphone, Gamepad2, ExternalLink } from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      icon: <Gamepad2 className="text-blue-600" size={24} />,
      title: 'KhoirQuest',
      description: 'Game edukasi interaktif yang menyenangkan untuk anak usia dini.',
      color: 'bg-blue-50',
      url: 'https://khoirquest.paud.app/',
      isNew: true
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Petualangan Bermain dan Belajar
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600">
            Temukan aplikasi edukasi terbaik yang dirancang untuk mendukung tumbuh kembang si kecil.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex justify-center"
        >
          {solutions.map((solution, index) => {
            const isLink = !!solution.url;
            const Card: any = isLink ? motion.a : motion.div;
            const cardProps = isLink ? { href: solution.url, target: "_blank", rel: "noopener noreferrer" } : {};

            return (
              <Card 
                key={index}
                {...cardProps}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className={`w-full max-w-2xl bg-white/70 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-2xl border-4 ${solution.isNew ? 'border-primary/20' : 'border-white'} hover:shadow-primary/20 transition-all relative block group overflow-hidden`}
              >
                {/* Playful background blobs inside the card */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-100 rounded-full mix-blend-multiply opacity-50 group-hover:scale-150 transition-transform duration-700"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                  <div className={`w-28 h-28 shrink-0 rounded-3xl flex items-center justify-center shadow-inner ${solution.color}`}>
                    <Gamepad2 className="text-blue-500 w-14 h-14" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                      <h3 className="font-heading font-extrabold text-3xl text-slate-800">
                        {solution.title}
                      </h3>
                      {solution.isNew && (
                        <span className="bg-gradient-to-r from-pink-500 to-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider self-center md:self-auto shadow-md">Terbaru!</span>
                      )}
                    </div>
                    <p className="text-slate-600 text-lg leading-relaxed mb-6 font-medium">{solution.description}</p>
                    
                    {isLink && (
                      <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-primary transition-colors shadow-lg group-hover:shadow-xl">
                        Mainkan Sekarang <ExternalLink size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
