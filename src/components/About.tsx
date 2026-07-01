import { motion } from 'motion/react';
import { fadeInUp } from '../lib/animations';
import { CheckCircle2, Star, Sparkles, Heart, Smile } from 'lucide-react';

export default function About() {
  const benefits = [
    { text: 'Pembelajaran Interaktif & Menyenangkan', icon: <Star className="text-yellow-400 mt-1 flex-shrink-0" size={24} /> },
    { text: 'Konten Edukatif Ramah Anak', icon: <Heart className="text-pink-400 mt-1 flex-shrink-0" size={24} /> },
    { text: 'Mendukung Perkembangan Kognitif', icon: <Sparkles className="text-cyan-400 mt-1 flex-shrink-0" size={24} /> },
    { text: 'Mudah Digunakan oleh Anak & Guru', icon: <Smile className="text-emerald-400 mt-1 flex-shrink-0" size={24} /> },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative"
          >
            <div className="aspect-[4/3] bg-white p-3 rounded-[3rem] rounded-tr-[5rem] rounded-bl-[5rem] shadow-2xl relative border border-slate-100 rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full rounded-[2.5rem] rounded-tr-[4.5rem] rounded-bl-[4.5rem] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-yellow-300/40 mix-blend-multiply z-10"></div>
                <img 
                  src="/indonesian-children.png" 
                  alt="Anak-anak PAUD Indonesia belajar dan bermain" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Membangun Pengalaman Belajar yang Menyenangkan
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              PAUDapp berdedikasi untuk menghadirkan pengalaman belajar digital yang seru dan bermanfaat. Kami merancang dan mengkurasi berbagai aplikasi interaktif yang memadukan bermain dan belajar untuk merangsang kreativitas anak usia dini.
            </p>
            
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  {benefit.icon}
                  <span className="text-slate-700 font-bold text-lg leading-tight">{benefit.text}</span>
                </div>
              ))}
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
