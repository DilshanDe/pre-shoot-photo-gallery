import React, { useState, useEffect, useRef } from 'react';
import Countdown from 'react-countdown';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Heart, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import confetti from 'canvas-confetti';

// ── Floating Particles ──
const FloatingParticles = () => {
  const particles = Array.from({ length: 12 });
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: `-20px`,
            width: `${Math.random() * 4 + 3}px`,
            height: `${Math.random() * 4 + 3}px`,
            animationDuration: `${Math.random() * 12 + 8}s`,
            animationDelay: `${Math.random() * 8}s`,
            opacity: Math.random() * 0.5 + 0.2,
          }}
        />
      ))}
    </div>
  );
};

// ── SVG Ornamental Mandala ──
const Mandala = ({ size = 400, opacity = 0.06, spin = false }) => (
  <svg
    width={size} height={size}
    viewBox="0 0 200 200"
    className={spin ? 'spin-slow' : ''}
    style={{ opacity }}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="100" cy="100" r="95" stroke="#c9a84c" strokeWidth="0.3" />
    <circle cx="100" cy="100" r="75" stroke="#c9a84c" strokeWidth="0.3" />
    <circle cx="100" cy="100" r="55" stroke="#c9a84c" strokeWidth="0.5" />
    <circle cx="100" cy="100" r="35" stroke="#c9a84c" strokeWidth="0.3" />
    <circle cx="100" cy="100" r="15" stroke="#c9a84c" strokeWidth="0.5" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 100 100)`}>
        <line x1="100" y1="5" x2="100" y2="25" stroke="#c9a84c" strokeWidth="0.5" />
        <line x1="100" y1="35" x2="100" y2="55" stroke="#c9a84c" strokeWidth="0.3" />
        <circle cx="100" cy="28" r="2" fill="#c9a84c" fillOpacity="0.4" />
        <path d="M100 60 Q105 70 100 80 Q95 70 100 60Z" fill="#c9a84c" fillOpacity="0.3" />
      </g>
    ))}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 100 100)`}>
        <path d="M100 16 Q103 22 100 28 Q97 22 100 16Z" fill="#c9a84c" fillOpacity="0.5" />
      </g>
    ))}
  </svg>
);

// ── Gold Divider ──
const GoldDivider = ({ text }) => (
  <div className="ornament-divider my-6">
    <span className="text-[#c9a84c] text-lg">✦</span>
    {text && <span className="font-sans-custom text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] opacity-70">{text}</span>}
    <span className="text-[#c9a84c] text-lg">✦</span>
  </div>
);

// ── Countdown Renderer ──
const renderer = ({ days, hours, minutes, seconds, completed }) => {
  if (completed) return <p className="text-[#c9a84c] tracking-widest uppercase text-sm">The day has arrived ✦</p>;
  return (
    <div className="flex justify-center gap-3 md:gap-6 my-8">
      {[
        { label: 'Days', value: days },
        { label: 'Hours', value: hours },
        { label: 'Mins', value: minutes },
        { label: 'Secs', value: seconds },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="text-center"
        >
          <div className="countdown-box w-16 h-16 md:w-24 md:h-24 flex flex-col items-center justify-center px-2">
            <span className="font-serif-custom text-2xl md:text-4xl font-light gold-text leading-none">
              {String(item.value).padStart(2, '0')}
            </span>
          </div>
          <p className="font-sans-custom text-[8px] md:text-[10px] uppercase tracking-[0.25em] mt-2 text-[#c9a84c] opacity-50">
            {item.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════
// ── Envelope Screen ──
// ══════════════════════════════════════════
const EnvelopeReveal = ({ setRevealState, onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    if (onOpen) onOpen();
    setTimeout(() => setRevealState('details'), 2800);
  };

  return (
    <motion.div
      key="envelope-screen"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="fixed inset-0 z-50 envelope-bg flex flex-col items-center justify-center overflow-hidden"
    >
      <FloatingParticles />

      {/* Background Mandala */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Mandala size={600} opacity={0.04} spin />
      </div>

      {/* Top label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mb-12 text-center z-10"
      >
        <p className="font-serif-custom text-[#c9a84c] opacity-60 text-xs tracking-[0.4em] uppercase mb-2">You are cordially invited to</p>
        <h1 className="font-display text-5xl md:text-7xl shimmer-text">Nimesh & Dasunika</h1>
      </motion.div>

      {/* Envelope */}
      <div
        className="relative w-[300px] h-[200px] md:w-[420px] md:h-[270px] cursor-pointer z-10 group"
        onClick={!isOpening ? handleOpen : undefined}
      >
        {/* Envelope Base */}
        <div className="absolute inset-0 rounded-xl shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #2a1f0e, #1a1208)' }}>
          {/* Gold border */}
          <div className="absolute inset-[1px] rounded-xl border border-[#c9a84c] opacity-30" />
          {/* Diagonal pattern */}
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 10px)' }} />
        </div>

        {/* Side flaps */}
        <div className="absolute inset-0 z-20 pointer-events-none"
          style={{ clipPath: "polygon(0 0, 50% 50%, 0 100%)", background: 'linear-gradient(135deg, #1e1508, #2d2010)' }} />
        <div className="absolute inset-0 z-20 pointer-events-none"
          style={{ clipPath: "polygon(100% 0, 50% 50%, 100% 100%)", background: 'linear-gradient(225deg, #1e1508, #2d2010)' }} />

        {/* Bottom flap */}
        <div className="absolute inset-0 z-30 pointer-events-none"
          style={{ clipPath: "polygon(0 100%, 50% 50%, 100% 100%)", background: 'linear-gradient(0deg, #251b0a, #1a1208)' }} />

        {/* Card inside */}
        <motion.div
          initial={{ y: 0, zIndex: 10 }}
          animate={isOpening ? {
            y: -160, zIndex: 50,
            transition: { y: { duration: 1.2, delay: 0.7, ease: "backOut" }, zIndex: { delay: 0.4 } }
          } : { y: 0, zIndex: 10 }}
          className="absolute top-2 bottom-2 left-2 right-2 rounded-lg flex flex-col items-center justify-center text-center p-4"
          style={{ background: 'linear-gradient(145deg, #1e1508, #150f04)', border: '1px solid rgba(201,168,76,0.2)' }}
        >
          <p className="font-sans-custom text-[8px] tracking-[0.4em] uppercase text-[#c9a84c] opacity-50 mb-2">You're Invited</p>
          <div className="flex gap-3 my-2">
            <div className="relative">
              <img src="/groom.png" className="w-16 h-22 md:w-20 md:h-28 object-cover rounded-md shadow-lg" alt="groom"
                style={{ border: '1px solid rgba(201,168,76,0.3)' }} />
            </div>
            <div className="flex items-center">
              <span className="font-display text-3xl text-[#c9a84c]">&</span>
            </div>
            <div className="relative">
              <img src="/bride.png" className="w-16 h-22 md:w-20 md:h-28 object-cover rounded-md shadow-lg" alt="bride"
                style={{ border: '1px solid rgba(201,168,76,0.3)' }} />
            </div>
          </div>
          <p className="font-serif-custom text-[#c9a84c] text-xs italic opacity-60 mt-1">June 01 · 2026</p>
        </motion.div>

        {/* Top flap */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{ transformOrigin: "top", transformStyle: "preserve-3d" }}
          className="absolute top-0 left-0 right-0 h-full z-40 pointer-events-none"
        >
          {/* Front */}
          <div className="absolute inset-0 rounded-t-xl"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              background: 'linear-gradient(180deg, #2d2010, #1a1208)',
              backfaceVisibility: "hidden"
            }}>
            {/* Wax Seal */}
            <motion.div
              animate={isOpening ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute left-1/2 -translate-x-1/2 pointer-events-auto cursor-pointer"
              style={{ top: '30%' }}
              onClick={(e) => { e.stopPropagation(); if (!isOpening) handleOpen(); }}
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center relative group-hover:scale-110 transition-transform duration-300"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #8a6a20, #5c4010)',
                  border: '2px solid rgba(201,168,76,0.4)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(201,168,76,0.2)'
                }}>
                <span className="font-display text-[#e8c97a] text-2xl leading-none pb-1">N&D</span>
              </div>
            </motion.div>
          </div>
          {/* Back */}
          <div className="absolute inset-0"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              background: '#120d04',
              transform: "rotateX(180deg)", backfaceVisibility: "hidden"
            }} />
        </motion.div>
      </div>

      {/* CTA */}
      {!isOpening && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center z-10"
        >
          <motion.p
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="font-sans-custom text-[10px] tracking-[0.4em] uppercase text-[#c9a84c] opacity-40"
          >
            Tap seal to open
          </motion.p>
          <ChevronDown className="text-[#c9a84c] opacity-20 mx-auto mt-2" size={16} />
        </motion.div>
      )}

      {/* Bottom date */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 font-serif-custom text-[#c9a84c] text-xs tracking-[0.3em]"
      >
        MONDAY · JUNE 01 · 2026
      </motion.p>
    </motion.div>
  );
};

// ══════════════════════════════════════════
// ── Main Invitation ──
// ══════════════════════════════════════════
const WeddingInvitation = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', status: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [revealState, setRevealState] = useState('initial');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio('/music.mp3');
    audioRef.current.loop = true;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Play failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  const fireHeartRain = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;
    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#c9a84c', '#f0d583', '#ffffff'] });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#c9a84c', '#f0d583', '#ffffff'] });
    }, 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Save to Firebase (Existing)
      await addDoc(collection(db, "rsvp"), { ...formData, submittedAt: new Date() });

      // 2. Save to Google Sheets / Excel
      // NOTE: Replace the URL below with your actual Google Apps Script Web App URL
      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwpCsnLhv21thTexZ-0cCrjifiglT7_HrLEGgcBgJ3WSjToXXTvQZ3t0jKaSM4reexQ/exec";

      if (GOOGLE_SCRIPT_URL && !GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_SCRIPT_URL_HERE")) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            contact: formData.contact,
            status: formData.status,
            message: formData.message,
            date: new Date().toLocaleString()
          }),
        }).catch(err => console.log("Google Sheets Error: ", err));
      }

      if (formData.status === "Accept") {
        fireHeartRain();
        setSubmitted('accept');
      } else {
        setSubmitted('decline');
      }
      setFormData({ name: '', contact: '', status: '', message: '' });
    } catch (error) {
      console.error(error);
      alert("Oops! Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {revealState !== 'details' && (
          <EnvelopeReveal
            setRevealState={setRevealState}
            onOpen={() => {
              if (audioRef.current) {
                audioRef.current.play()
                  .then(() => setIsPlaying(true))
                  .catch(e => console.log("Audio play failed:", e));
              }
            }}
          />
        )}
      </AnimatePresence>

      {revealState === 'details' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.3 }}
          className="min-h-screen relative"
          style={{ background: 'linear-gradient(180deg, #0a0700 0%, #0f0b07 100%)' }}
        >
          {/* Floating Music Toggle */}
          <button
            onClick={togglePlay}
            className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:scale-110 transition-transform duration-300"
            style={{
              border: '1px solid rgba(201,168,76,0.4)',
              background: 'linear-gradient(145deg, rgba(30, 21, 8, 0.9), rgba(20, 14, 5, 0.9))',
              backdropFilter: 'blur(8px)'
            }}
          >
            {isPlaying ? (
              <Volume2 size={24} className="text-[#c9a84c]" />
            ) : (
              <VolumeX size={24} className="text-[#c9a84c] opacity-50" />
            )}
          </button>

          <FloatingParticles />

          {/* ── HERO ── */}
          <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            {/* Background layers */}
            <div className="absolute inset-0"
              style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(201,168,76,0.07) 0%, transparent 70%)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <Mandala size={700} opacity={0.06} spin />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="relative z-10 flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.5em' }}
                animate={{ opacity: 1, letterSpacing: '0.4em' }}
                transition={{ delay: 0.8, duration: 1 }}
                className="font-sans-custom text-[10px] md:text-xs uppercase tracking-[0.4em] text-[#c9a84c] opacity-60 mb-6"
              >
                You are cordially invited
              </motion.p>

              {/* Couple images */}
              <div className="flex items-center gap-6 mb-10">
                <motion.div
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                >
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-full opacity-40"
                      style={{ background: 'linear-gradient(135deg, #c9a84c, transparent)' }} />
                    <img src="/groom.png" alt="groom"
                      className="w-24 h-32 md:w-32 md:h-44 object-cover rounded-2xl relative z-10"
                      style={{ border: '1px solid rgba(201,168,76,0.3)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }} />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
                  className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full"
                  style={{ background: 'linear-gradient(135deg, #8a6a20, #c9a84c)', boxShadow: '0 0 30px rgba(201,168,76,0.3)' }}
                >
                  <span className="font-display text-2xl md:text-3xl text-white">&</span>
                </motion.div>

                <motion.div
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                >
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-full opacity-40"
                      style={{ background: 'linear-gradient(225deg, #c9a84c, transparent)' }} />
                    <img src="/bride.png" alt="bride"
                      className="w-24 h-32 md:w-32 md:h-44 object-cover rounded-2xl relative z-10"
                      style={{ border: '1px solid rgba(201,168,76,0.3)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }} />
                  </div>
                </motion.div>
              </div>

              {/* Names */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 1 }}
                className="font-display text-6xl md:text-9xl shimmer-text leading-none mb-3"
              >
                Nimesh & Dasunika
              </motion.h1>

              <GoldDivider />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="font-serif-custom text-lg md:text-xl italic text-[#c9a84c] opacity-70 tracking-wider"
              >
                Monday, June 01, 2026
              </motion.p>
              <p className="font-sans-custom text-[10px] tracking-[0.3em] uppercase text-[#c9a84c] opacity-30 mt-2">
                Celebrating our love story
              </p>

              {/* Scroll cue */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-12"
              >
                <ChevronDown size={20} className="text-[#c9a84c] opacity-30" />
              </motion.div>
            </motion.div>
          </section>

          {/* ── COUPLE INTRODUCTION ── */}
          <section className="relative py-24 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0a0700, #120d04)' }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Mandala size={700} opacity={0.04} spin />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="relative z-10 max-w-5xl mx-auto"
            >
              <div className="text-center mb-16">
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] opacity-50 mb-3">
                  Together in love
                </p>
                <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-3">
                  The Couple
                </h2>
                <GoldDivider />
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                {/* Groom Card */}
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="glass-card p-10 text-center flex-1 max-w-xs hover:border-[rgba(201,168,76,0.4)] transition-all duration-500"
                >
                  <p className="font-sans-custom text-[8px] uppercase tracking-[0.35em] text-[#c9a84c] opacity-40 mb-4">
                    Beloved Son of
                  </p>
                  <p className="font-sans-custom text-[11px] uppercase tracking-[0.2em] text-[#c9a84c] opacity-60 mb-6">
                    {/* TODO: Replace with actual parent names */}
                    Mr. and Mrs. Perera
                  </p>
                  <div className="h-px w-16 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
                  <h3 className="font-display text-6xl shimmer-text leading-tight">
                    Nimesh
                  </h3>
                </motion.div>

                {/* Center & */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.5, type: 'spring' }}
                  className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center z-10"
                  style={{
                    background: 'linear-gradient(135deg, #8a6a20, #c9a84c)',
                    boxShadow: '0 0 40px rgba(201,168,76,0.3), 0 0 80px rgba(201,168,76,0.1)'
                  }}
                >
                  <span className="font-display text-3xl text-[#0f0b07] leading-none">&</span>
                </motion.div>

                {/* Bride Card */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="glass-card p-10 text-center flex-1 max-w-xs hover:border-[rgba(201,168,76,0.4)] transition-all duration-500"
                >
                  <p className="font-sans-custom text-[8px] uppercase tracking-[0.35em] text-[#c9a84c] opacity-40 mb-4">
                    Beloved Daughter of
                  </p>
                  <p className="font-sans-custom text-[11px] uppercase tracking-[0.2em] text-[#c9a84c] opacity-60 mb-6">
                    {/* TODO: Replace with actual parent names */}
                    Mr. and Mrs. Dissanayaka
                  </p>
                  <div className="h-px w-16 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
                  <h3 className="font-display text-6xl shimmer-text leading-tight">
                    Dasunika
                  </h3>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* ── COUNTDOWN ── */}
          <section className="relative py-20 px-6 text-center overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0a0700, #120d04, #0a0700)' }}>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none opacity-10">
              <Mandala size={400} opacity={1} />
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-10">
              <Mandala size={400} opacity={1} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] opacity-50 mb-6">
                Counting down to the big day
              </p>
              <Countdown date={new Date("2026-06-01T10:00:00")} renderer={renderer} />
            </motion.div>
          </section>

          {/* ── EVENT DETAILS ── */}
          <section className="relative py-24 px-6 max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] opacity-50 mb-3">
                Join us for
              </p>
              <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-3">
                Wedding Ceremony
              </h2>
              <GoldDivider />

              <div className="grid md:grid-cols-3 gap-8 mt-12 mb-14">
                {[
                  { Icon: Calendar, label: 'Date', value: 'June 01, 2026' },
                  { Icon: Clock, label: 'Time', value: '10:00 AM Onwards' },
                  { Icon: MapPin, label: 'Location', value: 'Bandarawela' },
                ].map(({ Icon, label, value }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.7 }}
                    className="glass-card p-8 group hover:border-[rgba(201,168,76,0.4)] transition-all duration-500"
                  >
                    <div className="w-12 h-12 mx-auto mb-5 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)' }}>
                      <Icon size={20} className="text-[#c9a84c] group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="font-sans-custom text-[9px] uppercase tracking-[0.35em] text-[#c9a84c] opacity-50 mb-3">
                      {label}
                    </p>
                    <p className="font-serif-custom text-xl text-[#f7f0e8] font-light">
                      {value}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="https://maps.google.com/?q=Bandarawela"
                target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="glow-btn inline-flex items-center gap-3 text-[#0f0b07] px-10 py-4 rounded-full font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium shadow-[0_0_40px_rgba(201,168,76,0.2)]"
              >
                <MapPin size={14} />
                Get Directions
              </motion.a>
            </motion.div>
          </section>

          {/* ── VENUE ── */}
          <section className="relative py-24 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0a0700, #0f0b07)' }}>
            <div className="absolute top-0 left-0 pointer-events-none -translate-x-1/3 -translate-y-1/3 opacity-10">
              <Mandala size={500} opacity={1} spin />
            </div>
            <div className="absolute bottom-0 right-0 pointer-events-none translate-x-1/3 translate-y-1/3 opacity-10">
              <Mandala size={500} opacity={1} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="relative z-10 max-w-6xl mx-auto"
            >
              <div className="text-center mb-16">
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] opacity-50 mb-3">
                  The Venue
                </p>
                <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-3">
                  Where We Celebrate
                </h2>
                <GoldDivider />
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left – Venue Info */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <p className="font-sans-custom text-[9px] uppercase tracking-[0.35em] text-[#c9a84c] opacity-40 mb-3">
                      The Venue
                    </p>
                    {/* TODO: Replace with actual venue name */}
                    <h3 className="font-display text-5xl md:text-6xl shimmer-text leading-tight mb-4">
                      The Grand Emperor Hall
                    </h3>
                    <div className="flex items-start gap-3 mb-4">
                      <MapPin size={16} className="text-[#c9a84c] mt-1 flex-shrink-0" />
                      <div>
                        {/* TODO: Replace with actual location */}
                        <p className="font-serif-custom text-xl text-[#f7f0e8] font-light italic">Bandarawela,</p>
                        <p className="font-serif-custom text-xl text-[#f7f0e8] font-light italic">Sri Lanka.</p>
                      </div>
                    </div>
                    <p className="font-serif-custom text-sm italic text-[#c9a84c] opacity-50 leading-relaxed mb-8">
                      We can't wait to celebrate together in a day filled with love, joy, and unforgettable memories.
                    </p>
                  </div>

                  {/* TODO: Replace href with actual venue Google Maps link */}
                  <motion.a
                    href="https://maps.google.com/?q=Bandarawela"
                    target="_blank" rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="glow-btn inline-flex items-center gap-3 text-[#0f0b07] px-8 py-4 rounded-full font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium self-start shadow-[0_0_40px_rgba(201,168,76,0.2)]"
                  >
                    <MapPin size={14} />
                    Get Directions
                  </motion.a>
                </motion.div>

                {/* Right – Map Embed */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.3 }}
                  className="relative"
                >
                  {/* Arched frame */}
                  <div className="relative rounded-t-[50%] rounded-b-2xl overflow-hidden"
                    style={{
                      border: '1px solid rgba(201,168,76,0.3)',
                      boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,168,76,0.1)'
                    }}
                  >
                    {/* Gold arch top glow */}
                    <div className="absolute top-0 left-0 right-0 h-1 z-10"
                      style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
                    {/* TODO: Replace the src with actual Google Maps embed URL for the venue */}
                    <iframe
                      title="Venue Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.84!2d80.9917!3d6.8278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae4616d7b4e8b1b%3A0x5e5e5e5e5e5e5e5e!2sBandarawela%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1620000000000"
                      width="100%"
                      height="420"
                      style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.85)' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* ── RSVP ── */}
          <section className="relative py-24 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0f0b07, #120d04)' }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Mandala size={600} opacity={0.04} spin />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="max-w-md mx-auto relative z-10"
            >
              <div className="text-center mb-10">
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-[#c9a84c] opacity-50 mb-3">
                  Your presence matters
                </p>
                <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-2">
                  RSVP
                </h2>
                <GoldDivider />
                <p className="font-serif-custom text-sm italic text-[#c9a84c] opacity-40 mt-2">
                  Kindly respond by May 15, 2026
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="glass-card p-10 text-center"
                  >
                    <Heart size={40} className="text-[#c9a84c] mx-auto mb-4 animate-pulse" />
                    <h3 className="font-display text-4xl gold-text mb-3">
                      {submitted === 'accept' ? "We can't wait!" : 'We understand'}
                    </h3>
                    <p className="font-serif-custom italic text-[#c9a84c] opacity-60 text-sm">
                      {submitted === 'accept'
                        ? 'Thank you! We are so thrilled to celebrate with you. ❤️'
                        : 'Thank you for letting us know. You will be missed.'}
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="glass-card p-8 space-y-5"
                  >
                    <input
                      type="text" required
                      placeholder="Your Full Name"
                      className="modern-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />

                    {/* Radio buttons */}
                    <div className="grid grid-cols-2 gap-3">
                      {['Accept', 'Decline'].map((opt) => (
                        <label key={opt}
                          className={`flex items-center justify-center gap-2 py-3 rounded-xl cursor-pointer transition-all duration-300 font-sans-custom text-[10px] uppercase tracking-[0.15em]
                            ${formData.status === opt
                              ? 'border border-[#c9a84c] bg-[rgba(201,168,76,0.1)] text-[#c9a84c]'
                              : 'border border-[rgba(247,240,232,0.08)] text-[rgba(247,240,232,0.4)] hover:border-[rgba(201,168,76,0.3)]'}`}
                        >
                          <input type="radio" name="status" value={opt} required
                            className="hidden"
                            checked={formData.status === opt}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                          />
                          {opt === 'Accept' ? '✦ Joyfully Accept' : '✦ Regretfully Decline'}
                        </label>
                      ))}
                    </div>

                    <input
                      type="text"
                      placeholder="Contact Number"
                      className="modern-input"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />

                    <textarea
                      placeholder="A message for us (optional)"
                      className="modern-input h-28 resize-none"
                      style={{ textTransform: 'none', letterSpacing: '0' }}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="glow-btn w-full py-4 rounded-xl font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium text-[#0f0b07] transition-all"
                    >
                      {loading ? 'Sending...' : 'Submit Response'}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* ── FOOTER ── */}
          <footer className="py-12 text-center relative"
            style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }}>
            <p className="font-display text-3xl gold-text mb-2">Nimesh & Dasunika</p>
            <p className="font-sans-custom text-[9px] tracking-[0.4em] uppercase text-[#c9a84c] opacity-30">
              © 2026 · Forever Begins
            </p>
          </footer>
        </motion.div>
      )}
    </>
  );
};

export default WeddingInvitation;