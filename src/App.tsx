/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Music, 
  Music2, 
  Heart, 
  ChevronDown,
  MailOpen,
  Send
} from 'lucide-react';

// --- Constants ---
const WEDDING_DATE = new Date("April 30, 2026 08:00:00").getTime();

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{ days: number, hours: number, minutes: number, seconds: number } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft(null);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleMusic = () => setIsPlaying(!isPlaying);

  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-wedding-gold/30">
      {/* --- Background Audio Placeholder (Simulation) --- */}
      {/* In a real app, you would use an <audio> tag here */}
      
      <AnimatePresence>
        {!isOpen ? (
          /* --- Opening Cover --- */
          <motion.div 
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-wedding-cream"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #D4AF37 1px, transparent 0)', backgroundSize: '40px 40px' }} />
            </div>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-center px-6 relative z-10"
            >
              <h4 className="uppercase tracking-[0.3em] text-wedding-gold text-xs mb-6 font-montserrat font-semibold">
                Undangan Pernikahan
              </h4>
              <div className="mb-8">
                <h1 className="font-serif text-5xl md:text-7xl text-stone-800 mb-2">Ibrar & Gita</h1>
                <p className="text-stone-500 font-serif italic text-lg">Ibrar Dinhaq & Gita Dwi Ananda Putri</p>
              </div>
              
              <button 
                onClick={() => { setIsOpen(true); setIsPlaying(true); }}
                className="group relative px-8 py-3 overflow-hidden rounded-full bg-wedding-gold text-white font-montserrat text-sm tracking-widest transition-all hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <MailOpen className="w-4 h-4" />
                  BUKA UNDANGAN
                </span>
                <motion.div 
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </button>
            </motion.div>
          </motion.div>
        ) : (
          /* --- Main Content --- */
          <motion.main 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-wedding-cream text-stone-800"
          >
            {/* --- Music Toggle --- */}
            <button 
              onClick={toggleMusic}
              className="fixed bottom-6 right-6 z-40 p-3 bg-white/80 backdrop-blur rounded-full shadow-lg border border-wedding-gold/20 text-wedding-gold hover:scale-110 transition-transform"
            >
              {isPlaying ? <Music className="w-5 h-5 animate-pulse" /> : <Music2 className="w-5 h-5" />}
            </button>

            {/* --- Hero Section --- */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                <motion.img 
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                  src="https://picsum.photos/seed/wedding/1920/1080?blur=5" 
                  alt="Wedding Background" 
                  className="w-full h-full object-cover opacity-20"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-wedding-cream/50 to-wedding-cream" />
              </div>

              <div className="relative text-center px-4 max-w-4xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                >
                  <p className="uppercase tracking-[0.4em] text-wedding-gold text-xs mb-8 font-montserrat font-semibold">The Wedding Celebration Of</p>
                  <h2 className="font-serif text-6xl md:text-8xl lg:text-9xl mb-6 text-stone-900 leading-tight">
                    Ibrar <span className="text-wedding-gold">&</span> Gita
                  </h2>
                  <p className="text-xl md:text-2xl font-serif italic text-stone-600 mb-12">
                    Kami mengundang Anda untuk merayakan hari bahagia kami
                  </p>

                  {/* Countdown */}
                  <div className="flex justify-center gap-4 md:gap-8 mb-12">
                    {timeLeft ? (
                      [
                        { label: 'Hari', value: timeLeft.days },
                        { label: 'Jam', value: timeLeft.hours },
                        { label: 'Menit', value: timeLeft.minutes },
                        { label: 'Detik', value: timeLeft.seconds }
                      ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                          <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-white border border-wedding-gold/20 flex items-center justify-center shadow-sm mb-2">
                            <span className="text-2xl md:text-4xl font-serif text-wedding-gold">{item.value.toString().padStart(2, '0')}</span>
                          </div>
                          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-montserrat text-stone-400 font-bold">{item.label}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-2xl font-serif text-wedding-gold italic">Hari Bahagia Telah Tiba!</div>
                    )}
                  </div>
                  
                  <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex flex-col items-center gap-2 text-stone-400"
                  >
                    <span className="text-[10px] tracking-[0.3em] uppercase font-montserrat">Scroll untuk detail</span>
                    <ChevronDown className="w-5 h-5 text-wedding-gold" />
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* --- Couple Section --- */}
            <section className="py-24 px-6 max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-center md:text-right"
                >
                  <h3 className="font-serif text-4xl mb-4">Ibrar Dinhaq</h3>
                  <p className="text-stone-500 leading-relaxed mb-6 font-serif italic text-lg line-clamp-3">
                    Putra dari Bapak Fulan & Ibu Fulanah
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full text-xs tracking-widest text-stone-400">
                    <Heart className="w-3 h-3 text-red-400 fill-red-400" /> CALON MEMPELAI PRIA
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-center md:text-left"
                >
                  <h3 className="font-serif text-4xl mb-4">Gita Dwi Ananda Putri</h3>
                  <p className="text-stone-500 leading-relaxed mb-6 font-serif italic text-lg line-clamp-3">
                    Putri dari Bapak Fulan & Ibu Fulanah
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 rounded-full text-xs tracking-widest text-stone-400">
                    <Heart className="w-3 h-3 text-red-400 fill-red-400" /> CALON MEMPELAI WANITA
                  </div>
                </motion.div>
              </div>
              
              <div className="mt-16 text-center">
                <div className="h-px w-24 bg-wedding-gold mx-auto mb-8" />
                <p className="max-w-2xl mx-auto text-stone-500 italic font-serif leading-relaxed text-lg">
                  "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
                  <span className="block mt-4 font-sans text-sm font-bold non-italic tracking-widest text-stone-400 uppercase">— Ar-Rum: 21</span>
                </p>
              </div>
            </section>

            {/* --- Event Details Section --- */}
            <section className="py-24 bg-stone-100/50 relative">
              <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-wedding-cream to-transparent" />
              
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="font-serif text-4xl md:text-5xl mb-4">Informasi Acara</h2>
                  <div className="h-px w-16 bg-wedding-gold mx-auto" />
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Akad Nikah */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="group"
                  >
                    <div className="h-full bg-white p-10 rounded-3xl border border-stone-200 shadow-sm transition-all hover:shadow-xl hover:-translate-y-2">
                      <div className="w-16 h-16 bg-wedding-gold/10 rounded-2xl flex items-center justify-center text-wedding-gold mb-8 transition-colors group-hover:bg-wedding-gold group-hover:text-white">
                        <Calendar className="w-8 h-8" />
                      </div>
                      <h4 className="font-serif text-3xl mb-6">Akad Nikah</h4>
                      
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <Calendar className="w-5 h-5 text-wedding-gold mt-1" />
                          <div>
                            <p className="font-montserrat font-bold text-xs uppercase tracking-widest text-stone-400 mb-1">Tanggal</p>
                            <p className="text-lg">Senin, 30 April 2026</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <Clock className="w-5 h-5 text-wedding-gold mt-1" />
                          <div>
                            <p className="font-montserrat font-bold text-xs uppercase tracking-widest text-stone-400 mb-1">Waktu</p>
                            <p className="text-lg">08.00 - 10.00 WIB</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <MapPin className="w-5 h-5 text-wedding-gold mt-1" />
                          <div>
                            <p className="font-montserrat font-bold text-xs uppercase tracking-widest text-stone-400 mb-1">Lokasi</p>
                            <p className="text-lg font-bold">SMA 3 PADANG PANJANG</p>
                            <p className="text-stone-400 text-sm mt-1">Padang Panjang, Sumatera Barat</p>
                          </div>
                        </div>
                      </div>

                      <button className="mt-10 w-full py-4 rounded-xl border-2 border-wedding-gold text-wedding-gold font-montserrat font-bold text-xs tracking-widest hover:bg-wedding-gold hover:text-white transition-colors flex items-center justify-center gap-2">
                        <MapPin className="w-4 h-4" /> PENUNJUK LOKASI
                      </button>
                    </div>
                  </motion.div>

                  {/* Resepsi (Optional, generated for completeness) */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="group"
                  >
                    <div className="h-full bg-stone-900 p-10 rounded-3xl text-white shadow-xl transition-all hover:-translate-y-2">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-wedding-gold mb-8">
                        <Heart className="w-8 h-8" />
                      </div>
                      <h4 className="font-serif text-3xl mb-6">Resepsi</h4>
                      
                      <div className="space-y-6">
                        <div className="flex items-start gap-4 text-stone-300">
                          <Calendar className="w-5 h-5 text-wedding-gold mt-1" />
                          <div>
                            <p className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">Tanggal</p>
                            <p className="text-lg text-white">Senin, 30 April 2026</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4 text-stone-300">
                          <Clock className="w-5 h-5 text-wedding-gold mt-1" />
                          <div>
                            <p className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">Waktu</p>
                            <p className="text-lg text-white">11.00 WIB - Selesai</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 text-stone-300">
                          <MapPin className="w-5 h-5 text-wedding-gold mt-1" />
                          <div>
                            <p className="font-montserrat font-bold text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">Lokasi</p>
                            <p className="text-lg font-bold text-white">GEDUNG PERTEMUAN SMA 3</p>
                            <p className="text-stone-500 text-sm mt-1">Padang Panjang, Sumatera Barat</p>
                          </div>
                        </div>
                      </div>

                      <button className="mt-10 w-full py-4 rounded-xl bg-wedding-gold text-white font-montserrat font-bold text-xs tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2">
                        <MapPin className="w-4 h-4" /> BUKA GOOGLE MAPS
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* --- RSVP Section --- */}
            <section className="py-24 px-6 max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="bg-white border border-wedding-gold/20 p-12 rounded-[3rem] shadow-sm relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-wedding-gold/5 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-wedding-gold/5 rounded-full -ml-12 -mb-12" />

                <h2 className="font-serif text-4xl mb-6 relative z-10">Kehadiran</h2>
                <p className="text-stone-500 mb-10 max-w-lg mx-auto relative z-10">
                  Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i dapat hadir dan memberikan doa restu bagi kami.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center relative z-10">
                  <input 
                    type="text" 
                    placeholder="Nama Anda"
                    className="px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-wedding-gold transition-colors md:flex-1"
                  />
                  <select className="px-6 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-wedding-gold transition-colors md:w-48">
                    <option>Hadir</option>
                    <option>Tidak Hadir</option>
                    <option>Masih Ragu</option>
                  </select>
                  <button className="px-8 py-4 bg-wedding-gold text-white rounded-2xl font-montserrat font-bold text-xs tracking-widest hover:shadow-lg transition-all flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" /> KIRIM
                  </button>
                </div>
              </motion.div>
            </section>

            {/* --- Footer --- */}
            <footer className="py-12 bg-wedding-cream border-t border-stone-200 text-center">
              <h5 className="font-serif text-2xl text-stone-900 mb-2">Ibrar & Gita</h5>
              <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-montserrat font-bold">Terima Kasih</p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
