import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { fadeInUp } from '../lib/animations';
import { Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Playful Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2 z-0"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 translate-y-1/2 -translate-x-1/2 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
        >
          <span className="inline-flex items-center gap-1 text-primary font-bold tracking-wider uppercase text-sm mb-4 bg-primary/10 px-4 py-2 rounded-full">
            <Sparkles size={16} /> Hubungi Kami
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Punya Pertanyaan Seputar Aplikasi Kami?
          </h2>
          <p className="text-lg text-slate-600">
            Tim PAUDapp selalu siap membantu Anda. Jangan ragu untuk mengirimkan pesan, saran, atau sekadar menyapa kami!
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div 
            className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-4 border-white relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            {/* Decorative inner blob */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-yellow-100 rounded-full opacity-50"></div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col gap-6 relative z-10" 
                  onSubmit={handleSubmit}
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-bold text-slate-700">Nama Lengkap</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        className="px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                        placeholder="Misal: Budi Santoso"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700">Email Aktif</label>
                      <input 
                        type="email" 
                        id="email" 
                        required
                        className="px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-pink-400/20 focus:border-pink-400 transition-all font-medium"
                        placeholder="nama@email.com"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="text-sm font-bold text-slate-700">Subjek</label>
                    <input 
                      type="text" 
                      id="subject" 
                      required
                      className="px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all font-medium"
                      placeholder="Apa yang ingin Anda bicarakan?"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700">Pesan</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      required
                      className="px-5 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-400/20 focus:border-emerald-400 transition-all resize-none font-medium"
                      placeholder="Tuliskan pesan Anda dengan detail di sini..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-primary to-cyan-500 text-white font-extrabold text-lg py-4 rounded-2xl hover:shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Pesan Sekarang'} {!isSubmitting && <Send size={20} />}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10 relative z-10"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-inner">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="font-heading font-extrabold text-3xl text-slate-900 mb-4">Hore! Pesan Terkirim</h3>
                  <p className="text-slate-600 text-lg mb-8 max-w-sm">
                    Terima kasih telah menghubungi PAUDapp. Tim kami akan membalas pesan Anda secepatnya (ini masih simulasi ya!).
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="bg-slate-100 text-slate-700 font-bold px-8 py-3 rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Kirim Pesan Lain
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
