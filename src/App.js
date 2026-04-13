import React, { useState } from 'react';
import Countdown from 'react-countdown';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Heart } from 'lucide-react';
import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import confetti from 'canvas-confetti'; // අලුතින් එකතු කරන ලදී

// Countdown පෙනුම සකසන කොටස
const renderer = ({ days, hours, minutes, seconds }) => {
  return (
    <div className="flex justify-center gap-4 md:gap-8 my-8">
      {[
        { label: 'Days', value: days },
        { label: 'Hours', value: hours },
        { label: 'Mins', value: minutes },
        { label: 'Secs', value: seconds },
      ].map((item, index) => (
        <div key={index} className="text-center">
          <div className="bg-[#3d322a] text-[#d4a373] w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-lg text-2xl md:text-3xl font-bold shadow-xl">
            {item.value}
          </div>
          <p className="text-[10px] uppercase tracking-widest mt-2 text-gray-400">{item.label}</p>
        </div>
      ))}
    </div>
  );
};

const EnvelopeReveal = ({ setRevealState }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => {
      setRevealState('details');
    }, 2800);
  };

  return (
    <motion.div
      key="envelope-screen"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="fixed inset-0 z-50 bg-[#2d241e] flex flex-col items-center justify-center overflow-hidden"
    >
      <div
        className="relative w-[340px] h-[220px] md:w-[480px] md:h-[300px] cursor-pointer group"
        onClick={!isOpening ? handleOpen : undefined}
      >
        {/* Envelope Base */}
        <div className="absolute inset-0 bg-[#dfc49e] rounded shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-0"></div>

        {/* The Card Inside */}
        <motion.div
          initial={{ y: 0, zIndex: 10 }}
          animate={isOpening ? {
            y: -180,
            zIndex: 50,
            transition: { y: { duration: 1.2, delay: 0.8, ease: "backOut" }, zIndex: { delay: 0.4 } }
          } : { y: 0, zIndex: 10 }}
          className="absolute top-2 bottom-2 left-2 right-2 bg-[#fdf8f0] rounded flex flex-col items-center justify-center text-center shadow-2xl p-4 border border-[#e6d5c3]"
        >
          <h3 className="text-2xl md:text-4xl font-serif text-[#d4a373] mb-4 uppercase tracking-widest">You're Invited</h3>
          <div className="flex gap-4">
            <img src="/groom.png" className="w-20 h-28 md:w-28 md:h-36 object-cover shadow-md border-[3px] border-white" alt="groom" />
            <img src="/bride.png" className="w-20 h-28 md:w-28 md:h-36 object-cover shadow-md border-[3px] border-white" alt="bride" />
          </div>
        </motion.div>

        {/* Left Side Flap */}
        <div className="absolute inset-0 z-20 pointer-events-none drop-shadow-md"
          style={{ clipPath: "polygon(0 0, 50% 50%, 0 100%)", backgroundColor: "#d5b78f" }}></div>

        {/* Right Side Flap */}
        <div className="absolute inset-0 z-20 pointer-events-none drop-shadow-md"
          style={{ clipPath: "polygon(100% 0, 50% 50%, 100% 100%)", backgroundColor: "#d0b085" }}></div>

        {/* Bottom Flap */}
        <div className="absolute inset-0 z-30 pointer-events-none drop-shadow-xl"
          style={{ clipPath: "polygon(0 100%, 50% 50%, 100% 100%)", backgroundColor: "#e4cdad" }}></div>

        {/* Top Flap */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ transformOrigin: "top", transformStyle: "preserve-3d" }}
          className="absolute top-0 left-0 right-0 h-full z-40 pointer-events-none"
        >
          {/* Front of Top Flap */}
          <div className="absolute inset-0 bg-[#d8bb94]"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 50%)", backfaceVisibility: "hidden" }}>
            {/* Wax Seal */}
            <motion.div
              animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.1 }}
              className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#7c2020] rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center border-2 border-[#5c1c1c] z-50 pointer-events-auto cursor-pointer transition-transform hover:scale-110"
              onClick={(e) => { e.stopPropagation(); if (!isOpening) handleOpen(); }}
            >
              <span className="text-[#fdf8f0] font-serif italic text-xl drop-shadow-md pb-1">N&D</span>
            </motion.div>
          </div>
          {/* Back face of Top flap */}
          <div className="absolute inset-0 bg-[#c3a479]"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 50%)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }}>
          </div>
        </motion.div>

        {!isOpening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute -bottom-16 left-0 right-0 text-center text-white/50 text-xs tracking-[0.3em] uppercase animate-pulse pointer-events-none"
          >
            Tap seal to open
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

const WeddingInvitation = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', status: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [revealState, setRevealState] = useState('initial'); // 'initial', 'animating', 'details'

  // හදවත් වැස්ස ලබා දෙන function එක
  const fireHeartRain = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ff69b4', '#ff1493'], // රතු සහ රෝස පැහැයන්
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff0000', '#ff69b4', '#ff1493'],
      });
    }, 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "rsvp"), {
        ...formData,
        submittedAt: new Date()
      });

      if (formData.status === "Accept") {
        fireHeartRain(); // හදවත් වැස්ස ක්‍රියාත්මක වේ
        alert("Yay! ❤️ \nWe are so thrilled to celebrate our big day with you! See you soon!");
      } else {
        alert("Thank you for letting us know. \nYou will be missed, but we'll share the memories with you!");
      }

      setFormData({ name: '', contact: '', status: '', message: '' });
    } catch (error) {
      alert("Oops! Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {revealState !== 'details' && (
          <EnvelopeReveal setRevealState={setRevealState} />
        )}
      </AnimatePresence>

      {revealState === 'details' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="min-h-screen bg-[#fdf8f0] font-serif text-[#5d4037] selection:bg-[#d4a373] selection:text-white"
        >

          {/* --- HERO SECTION --- */}
          <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="z-10"
            >
              <span className="text-sm tracking-[0.3em] uppercase mb-6 block">Nimesh & Dasunika</span>

              <div className="w-64 h-64 mx-auto mb-8 bg-[#f5e6d3] rounded-full flex items-center justify-center border-4 border-white shadow-inner">
                <Heart className="text-[#d4a373] animate-pulse" size={80} />
              </div>

              <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-4 uppercase">Nimesh <span className="text-[#d4a373]">&</span> Dasunika</h1>
              <div className="h-[1px] w-32 bg-[#d4a373] mx-auto my-6"></div>
              <p className="text-lg tracking-widest uppercase italic">Monday, June 01, 2026</p>
              <p className="mt-2 text-gray-500 uppercase text-xs tracking-widest italic">Celebrating our love story</p>
            </motion.div>
          </section>

          {/* --- COUNTDOWN SECTION --- */}
          <section className="bg-[#2d241e] py-20 px-4 text-center text-white">
            <h3 className="text-sm tracking-[0.4em] uppercase mb-10 opacity-70 italic">Counting down to the big day</h3>
            <Countdown date={new Date("2026-06-01T10:00:00")} renderer={renderer} />
          </section>

          {/* --- EVENT DETAILS --- */}
          <section className="py-24 px-6 max-w-4xl mx-auto text-center">
            <motion.div whileInView={{ opacity: 1 }} initial={{ opacity: 0 }}>
              <h2 className="text-3xl md:text-4xl mb-12 font-light uppercase tracking-widest">Wedding Ceremony</h2>

              <div className="grid md:grid-cols-3 gap-12 mb-16 text-sm tracking-wide">
                <div className="flex flex-col items-center">
                  <Calendar className="mb-4 text-[#d4a373]" size={30} />
                  <p className="font-bold uppercase mb-1">Date</p>
                  <p>June 01, 2026</p>
                </div>
                <div className="flex flex-col items-center">
                  <Clock className="mb-4 text-[#d4a373]" size={30} />
                  <p className="font-bold uppercase mb-1">Time</p>
                  <p>10:00 AM Onwards</p>
                </div>
                <div className="flex flex-col items-center">
                  <MapPin className="mb-4 text-[#d4a373]" size={30} />
                  <p className="font-bold uppercase mb-1">Location</p>
                  <p>Bandarawela</p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Bandarawela"
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-[#d4a373] hover:bg-[#b58a5f] text-white px-10 py-4 rounded-full transition-all duration-300 shadow-lg uppercase text-xs tracking-[0.2em]"
              >
                Get Directions
              </a>
            </motion.div>
          </section>

          {/* --- RSVP FORM --- */}
          <section className="bg-white py-24 px-6 shadow-2xl rounded-t-[50px] md:rounded-t-[100px]">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-light mb-2 uppercase tracking-tighter">Please Confirm</h2>
                <p className="text-sm text-gray-400 italic">Kindly respond by May 15, 2026</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <input
                  type="text" required placeholder="YOUR FULL NAME"
                  className="w-full border-b border-gray-200 py-3 focus:border-[#d4a373] outline-none transition-colors text-sm uppercase tracking-widest"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <div className="flex gap-8 justify-center py-4">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="status" value="Accept" required
                      checked={formData.status === "Accept"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="accent-[#d4a373] w-4 h-4"
                    />
                    <span className="text-sm uppercase tracking-widest group-hover:text-[#d4a373] transition-colors">Joyfully Accept</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="status" value="Decline"
                      checked={formData.status === "Decline"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="accent-[#d4a373] w-4 h-4"
                    />
                    <span className="text-sm uppercase tracking-widest group-hover:text-[#d4a373] transition-colors">Regretfully Decline</span>
                  </label>
                </div>

                <input
                  type="text" placeholder="CONTACT NUMBER"
                  className="w-full border-b border-gray-200 py-3 focus:border-[#d4a373] outline-none transition-colors text-sm tracking-widest"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />

                <textarea
                  placeholder="A MESSAGE FOR US (OPTIONAL)"
                  className="w-full border border-gray-100 p-4 rounded-lg focus:border-[#d4a373] outline-none text-sm h-32 italic"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />

                <button
                  disabled={loading}
                  className="w-full bg-[#2d241e] text-white py-4 rounded-lg uppercase tracking-[0.3em] text-xs hover:bg-black transition-all shadow-xl active:scale-95"
                >
                  {loading ? "Processing..." : "Submit Response"}
                </button>
              </form>
            </div>
          </section>

          {/* --- FOOTER --- */}
          <footer className="py-12 text-center opacity-40 text-xs tracking-[0.3em] uppercase">
            <p>© 2026 Nimesh & Dasunika • Forever Begins</p>
          </footer>
        </motion.div>
      )}
    </>
  );
};

export default WeddingInvitation;