import React, { useState, useEffect, useRef } from 'react';
import Countdown from 'react-countdown';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Heart, ChevronDown, ChevronUp, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import confetti from 'canvas-confetti';

// ── Floating Particles ──
const FloatingParticles = () => {
  const particles = Array.from({ length: 18 });
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((_, i) => {
        const type = i % 3;
        let className = 'particle-sparkle';
        let size = Math.random() * 4 + 3;
        let customStyle = {};

        if (type === 1) {
          className = 'particle-petal';
          size = Math.random() * 8 + 6;
          customStyle = {
            transform: `rotate(${Math.random() * 360}deg)`,
          };
        } else if (type === 2) {
          className = 'particle-leaf';
          size = Math.random() * 7 + 5;
          customStyle = {
            transform: `rotate(${Math.random() * 360}deg)`,
          };
        }

        return (
          <div
            key={i}
            className={className}
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `-20px`,
              width: `${size}px`,
              height: `${size}px`,
              animationDuration: `${Math.random() * 14 + 10}s`,
              animationDelay: `${Math.random() * 10}s`,
              opacity: Math.random() * 0.4 + 0.3,
              ...customStyle,
            }}
          />
        );
      })}
    </div>
  );
};

// ── SVG Ornamental Mandala ──
const Mandala = ({ size = 400, opacity = 0.06, spin = false, color = "#c9a84c" }) => (
  <svg
    width={size} height={size}
    viewBox="0 0 200 200"
    className={spin ? 'spin-slow' : ''}
    style={{ opacity }}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="100" cy="100" r="95" stroke={color} strokeWidth="0.3" />
    <circle cx="100" cy="100" r="75" stroke={color} strokeWidth="0.3" />
    <circle cx="100" cy="100" r="55" stroke={color} strokeWidth="0.5" />
    <circle cx="100" cy="100" r="35" stroke={color} strokeWidth="0.3" />
    <circle cx="100" cy="100" r="15" stroke={color} strokeWidth="0.5" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 100 100)`}>
        <line x1="100" y1="5" x2="100" y2="25" stroke={color} strokeWidth="0.5" />
        <line x1="100" y1="35" x2="100" y2="55" stroke={color} strokeWidth="0.3" />
        <circle cx="100" cy="28" r="2" fill={color} fillOpacity="0.4" />
        <path d="M100 60 Q105 70 100 80 Q95 70 100 60Z" fill={color} fillOpacity="0.3" />
      </g>
    ))}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 100 100)`}>
        <path d="M100 16 Q103 22 100 28 Q97 22 100 16Z" fill={color} fillOpacity="0.5" />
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

// ── Flying Butterfly Component ──
const FlyingButterfly = ({ delay = 0, startX = '-10vw', startY = '30vh', pathX, pathY, className = "" }) => {
  const defaultPathX = ['-10vw', '25vw', '55vw', '85vw', '110vw'];
  const defaultPathY = ['40vh', '20vh', '50vh', '30vh', '60vh'];
  const defaultRotate = [15, 45, -20, 30, -10, 15];

  return (
    <motion.div
      initial={{ x: startX, y: startY, rotate: 0, scale: 0.5, opacity: 0 }}
      animate={{
        x: pathX || defaultPathX,
        y: pathY || defaultPathY,
        rotate: defaultRotate,
        scale: [0.4, 0.65, 0.5, 0.7, 0.5, 0.45],
        opacity: [0, 0.9, 0.9, 0.9, 0.9, 0]
      }}
      transition={{
        duration: 16,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay
      }}
      className={`butterfly-3d ${className}`}
      style={{ width: '45px', height: '45px' }}
    >
      <div className="relative w-full h-full flex items-center justify-center butterfly-container">
        {/* Left Wing */}
        <div className="absolute right-[48%] top-0 w-[22px] h-[36px] butterfly-wing-left">
          <svg viewBox="0 0 100 150" className="w-full h-full" overflow="visible">
            {/* Upper forewing */}
            <path
              d="M 100 100 C 50 10 5 10 5 45 C 5 75 45 95 100 100"
              fill="url(#butterfly-wing-grad)"
              stroke="#070c08"
              strokeWidth="2.5"
            />
            {/* Lower hindwing */}
            <path
              d="M 100 100 C 65 135 35 145 35 115 C 35 85 75 85 100 100"
              fill="url(#butterfly-wing-grad-lower)"
              stroke="#070c08"
              strokeWidth="2.5"
            />
            {/* Wing Veins */}
            <path d="M 100 100 L 20 40" stroke="#070c08" strokeWidth="1.5" opacity="0.6" />
            <path d="M 100 100 Q 50 30 25 65" stroke="#070c08" strokeWidth="1.2" opacity="0.6" />
            <path d="M 100 100 Q 70 70 40 100" stroke="#070c08" strokeWidth="1.2" opacity="0.6" />
            <path d="M 100 100 Q 70 105 50 125" stroke="#070c08" strokeWidth="1.2" opacity="0.6" />
            {/* White border dots */}
            <circle cx="12" cy="35" r="1" fill="#FCFAF7" />
            <circle cx="16" cy="25" r="1" fill="#FCFAF7" />
            <circle cx="26" cy="18" r="1" fill="#FCFAF7" />
            <circle cx="40" cy="14" r="1" fill="#FCFAF7" />
            <circle cx="42" cy="130" r="0.8" fill="#FCFAF7" />
            <circle cx="52" cy="137" r="0.8" fill="#FCFAF7" />
          </svg>
        </div>

        {/* Body */}
        <div className="absolute w-[3px] h-[26px] z-10" style={{ top: '8px' }}>
          <svg viewBox="0 0 10 90" className="w-full h-full">
            <path d="M 5 25 Q 1 10 -5 5" fill="none" stroke="#c9a84c" strokeWidth="1" />
            <path d="M 5 25 Q 9 10 15 5" fill="none" stroke="#c9a84c" strokeWidth="1" />
            <circle cx="-5" cy="5" r="0.8" fill="#c9a84c" />
            <circle cx="15" cy="5" r="0.8" fill="#c9a84c" />
            <ellipse cx="5" cy="30" rx="3" ry="3" fill="url(#butterfly-body-grad)" />
            <ellipse cx="5" cy="40" rx="2" ry="7" fill="url(#butterfly-body-grad)" />
            <ellipse cx="5" cy="62" rx="1.5" ry="12" fill="url(#butterfly-body-grad)" />
          </svg>
        </div>

        {/* Right Wing */}
        <div className="absolute left-[48%] top-0 w-[22px] h-[36px] butterfly-wing-right">
          <svg viewBox="0 0 100 150" className="w-full h-full" style={{ transform: 'scaleX(-1)' }} overflow="visible">
            {/* Upper forewing */}
            <path
              d="M 100 100 C 50 10 5 10 5 45 C 5 75 45 95 100 100"
              fill="url(#butterfly-wing-grad)"
              stroke="#070c08"
              strokeWidth="2.5"
            />
            {/* Lower hindwing */}
            <path
              d="M 100 100 C 65 135 35 145 35 115 C 35 85 75 85 100 100"
              fill="url(#butterfly-wing-grad-lower)"
              stroke="#070c08"
              strokeWidth="2.5"
            />
            {/* Wing Veins */}
            <path d="M 100 100 L 20 40" stroke="#070c08" strokeWidth="1.5" opacity="0.6" />
            <path d="M 100 100 Q 50 30 25 65" stroke="#070c08" strokeWidth="1.2" opacity="0.6" />
            <path d="M 100 100 Q 70 70 40 100" stroke="#070c08" strokeWidth="1.2" opacity="0.6" />
            <path d="M 100 100 Q 70 105 50 125" stroke="#070c08" strokeWidth="1.2" opacity="0.6" />
            {/* White border dots */}
            <circle cx="12" cy="35" r="1" fill="#FCFAF7" />
            <circle cx="16" cy="25" r="1" fill="#FCFAF7" />
            <circle cx="26" cy="18" r="1" fill="#FCFAF7" />
            <circle cx="40" cy="14" r="1" fill="#FCFAF7" />
            <circle cx="42" cy="130" r="0.8" fill="#FCFAF7" />
            <circle cx="52" cy="137" r="0.8" fill="#FCFAF7" />
          </svg>
        </div>

        {/* Global gradients definition */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <defs>
            <linearGradient id="butterfly-wing-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d49292" />
              <stop offset="45%" stopColor="#c9a84c" />
              <stop offset="100%" stopColor="#faf0d8" />
            </linearGradient>
            <linearGradient id="butterfly-wing-grad-lower" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a35858" />
              <stop offset="55%" stopColor="#c9a84c" />
              <stop offset="100%" stopColor="#1e3e26" />
            </linearGradient>
            <linearGradient id="butterfly-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#c9a84c" />
              <stop offset="50%" stopColor="#1e3e26" />
              <stop offset="100%" stopColor="#0a170e" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
};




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
            <span className="font-serif-custom text-2xl md:text-4xl font-semibold gold-text leading-none">
              {String(item.value).padStart(2, '0')}
            </span>
          </div>
          <p className="font-sans-custom text-[8px] md:text-[10px] uppercase tracking-[0.25em] mt-2 text-green-dark font-semibold opacity-85">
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
      {/* Hidden global SVG for definitions */}
      <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <defs>
          {/* Multi-stop gold gradient for metallic foil sheen reflection */}
          <linearGradient id="gold-foil-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d8b051" />
            <stop offset="15%" stopColor="#fef0cd" />
            <stop offset="30%" stopColor="#c0973e" />
            <stop offset="45%" stopColor="#ffd978" />
            <stop offset="60%" stopColor="#8a6521" />
            <stop offset="75%" stopColor="#ffd978" />
            <stop offset="90%" stopColor="#b28935" />
            <stop offset="100%" stopColor="#fef0cd" />
          </linearGradient>

          {/* Hot-foil Emboss/Deboss filter for 3D paper indentation look */}
          <filter id="gold-foil-emboss" x="-10%" y="-10%" width="120%" height="120%">
            <feOffset dx="-0.4" dy="-0.4" in="SourceAlpha" result="offset-light" />
            <feGaussianBlur stdDeviation="0.3" in="offset-light" result="blur-light" />
            <feFlood floodColor="#ffffff" floodOpacity="0.8" result="flood-light" />
            <feComposite operator="in" in="flood-light" in2="blur-light" result="light-highlight" />

            <feOffset dx="0.4" dy="0.4" in="SourceAlpha" result="offset-dark" />
            <feGaussianBlur stdDeviation="0.3" in="offset-dark" result="blur-dark" />
            <feFlood floodColor="#1e1302" floodOpacity="0.95" result="flood-dark" />
            <feComposite operator="in" in="flood-dark" in2="blur-dark" result="dark-shadow" />

            <feMerge>
              <feMergeNode in="dark-shadow" />
              <feMergeNode in="light-highlight" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <g id="floral-rose">
            <path d="M0,0 C1.5,-1 3,0 3.5,1.5 C3.8,3 2.5,4.5 1,4.5 C-1,4.5 -2.5,3 -2.2,1 C-1.8,-1.5 1,-3 3,-3 C5.5,-3 7.5,-0.5 7.2,2.5 C6.8,5.8 3.5,8 -0.2,7.5 C-4.2,7 -7,3.5 -6.2,-1 C-5.2,-6 -1,-9.5 4,-8.8 C9.5,-8 13.5,-3 12.8,2.8 C12,9 -1,13.8 -7,12 C-13,10 -17.5,3.5 -16,-3 C-14,-10.5 -7,-16 1,-16.5 C9.5,-17 17.5,-10 18, -1 C18.5,8 11.5,16.5 2,17.5 C-7.5,18.5 -16.5,11 -18,2 C-19,-6.5 -12,-15.5 -3.5,-17.8 C5,-20 15,-14 18,-6.5"
              fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M-10,-15 C-4,-23 10,-24 17,-17 C24,-10 25,4 20,12 C15,20 2,24 -8,20 C-18,16 -23,4 -19,-6"
              fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1" strokeLinecap="round" />
            <path d="M-22,-3 C-25,-12 -17,-22 -7,-24 C3,-26 15,-20 20,-12 M23,-1 C26,8 20,19 10,23 C0,27 -12,24 -19,17"
              fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.8" strokeLinecap="round" opacity="0.85" />
            {/* Fine calligraphic leaf/petal line shading for realistic sketch feel */}
            <path d="M -5,-10 Q -2,-13 2,-11 M 5,-8 Q 8,-9 10,-6 M 8,1 Q 10,4 8,8 M -2,8 Q -5,9 -8,6 M -10,0 Q -12,-3 -10,-6" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.5" strokeLinecap="round" opacity="0.75" />
            <path d="M -12,8 Q -7,14 0,13 M 5,12 Q 10,10 12,5 M 12,-3 Q 14,-7 11,-11" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.5" strokeLinecap="round" opacity="0.75" />
          </g>

          <g id="floral-leaf">
            <path d="M0,0 C5,-8 15,-10 22,-6 C18,3 8,6 0,0 Z" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M3,-1.5 Q11,-4 19,-5" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.6" opacity="0.7" />
            <path d="M7,-3 Q9,-6 11,-7" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.5" opacity="0.6" />
            <path d="M12,-4 Q14,-6 16,-7" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.5" opacity="0.6" />
            <path d="M6,-1.5 Q8,0 10,1" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.5" opacity="0.6" />
            <path d="M11,-2 Q13,-1 15,0" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.5" opacity="0.6" />
          </g>

          <g id="floral-sprig">
            <path d="M0,35 Q5,15 20,0" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1.2" strokeLinecap="round" />
            <use href="#floral-leaf" x="20" y="0" transform="rotate(-10) scale(0.9)" />
            <use href="#floral-leaf" x="12" y="10" transform="rotate(-50) scale(0.75)" />
            <use href="#floral-leaf" x="7" y="20" transform="rotate(-75) scale(0.65)" />
            <use href="#floral-leaf" x="16" y="5" transform="rotate(40) scale(0.7) scaleY(-1)" />
            <use href="#floral-leaf" x="9" y="15" transform="rotate(20) scale(0.6) scaleY(-1)" />
          </g>

          <g id="floral-bud">
            <path d="M0,10 Q2,-2 8,0 Q10,12 0,10 Z" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1" strokeLinecap="round" />
            <path d="M2,10 Q5,0 10,3 Q10,12 2,10 Z" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.8" strokeLinecap="round" />
            <path d="M-1,10 Q-3,5 2,2" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="0.8" strokeLinecap="round" />
            <path d="M0,10 Q4,12 8,10 L4,16 Z" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1" strokeLinecap="round" />
            <path d="M4,16 Q5,24 10,28" fill="none" stroke="url(#gold-foil-stroke)" strokeWidth="1" strokeLinecap="round" />
          </g>
        </defs>
      </svg>

      <FloatingParticles />

      {/* Background Mandala */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Mandala size={600} opacity={0.16} color="#dfb64c" spin />
      </div>

      {/* Top label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mb-12 text-center z-10"
      >
        <p className="font-serif-custom text-[#c9a84c] opacity-60 text-xs tracking-[0.4em] uppercase mb-2">You are cordially invited to</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl shimmer-text">Nimesh & Dasunika</h1>
      </motion.div>

      {/* Envelope */}
      <div
        className="relative w-[300px] h-[200px] md:w-[420px] md:h-[270px] cursor-pointer z-10 group"
        onClick={!isOpening ? handleOpen : undefined}
      >
        {/* Envelope Base */}
        <div className="absolute inset-0 rounded-xl shadow-[0_30px_80px_rgba(42,30,15,0.4)] overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #4d3a1b, #2b1f0c)' }}>
          {/* Gold border */}
          <div className="absolute inset-[1px] rounded-xl border border-[#c9a84c] opacity-40" />
          {/* Diagonal pattern */}
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'repeating-linear-gradient(45deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 10px)' }} />
        </div>

        {/* Side flaps */}
        <div className="absolute inset-0 z-20 pointer-events-none"
          style={{ clipPath: "polygon(0 0, 50% 50%, 0 100%)", background: 'linear-gradient(135deg, #2b1f0e, #4a381b)' }}
        >
          {/* Floral design for Left Flap */}
          <svg viewBox="0 0 420 270" className="absolute inset-0 w-full h-full pointer-events-none">
            <g opacity="0.8" filter="url(#gold-foil-emboss)">
              <use href="#floral-rose" x="40" y="80" transform="scale(1.2)" />
              <use href="#floral-rose" x="45" y="190" transform="scale(0.9) rotate(45)" />
              <use href="#floral-sprig" x="10" y="30" transform="rotate(30) scale(1.1)" />
              <use href="#floral-sprig" x="20" y="110" transform="rotate(80) scale(0.9)" />
              <use href="#floral-sprig" x="15" y="200" transform="rotate(120) scale(1.0)" />
              <use href="#floral-bud" x="70" y="130" transform="rotate(45) scale(0.9)" />
            </g>
            {/* Opaque Gold Speckles / Hot foil dust */}
            <g fill="url(#gold-foil-stroke)" filter="url(#gold-foil-emboss)" opacity="0.9">
              <circle cx="85" cy="55" r="1.5" />
              <circle cx="92" cy="58" r="0.8" />
              <circle cx="80" cy="50" r="1.0" />
              <circle cx="105" cy="140" r="1.5" />
              <circle cx="100" cy="146" r="0.8" />
              <circle cx="110" cy="135" r="1.0" />
              <circle cx="70" cy="210" r="1.2" />
              <circle cx="77" cy="216" r="0.7" />
            </g>
          </svg>
        </div>

        <div className="absolute inset-0 z-20 pointer-events-none"
          style={{ clipPath: "polygon(100% 0, 50% 50%, 100% 100%)", background: 'linear-gradient(225deg, #2b1f0e, #4a381b)' }}
        >
          {/* Floral design for Right Flap */}
          <svg viewBox="0 0 420 270" className="absolute inset-0 w-full h-full pointer-events-none">
            <g opacity="0.8" transform="translate(420, 0) scale(-1, 1)" filter="url(#gold-foil-emboss)">
              <use href="#floral-rose" x="40" y="90" transform="scale(1.2) rotate(-15)" />
              <use href="#floral-rose" x="45" y="180" transform="scale(0.9) rotate(35)" />
              <use href="#floral-sprig" x="10" y="40" transform="rotate(25) scale(1.1)" />
              <use href="#floral-sprig" x="20" y="120" transform="rotate(75) scale(0.9)" />
              <use href="#floral-sprig" x="15" y="210" transform="rotate(115) scale(1.0)" />
              <use href="#floral-bud" x="70" y="140" transform="rotate(40) scale(0.9)" />
            </g>
            {/* Opaque Gold Speckles / Hot foil dust (Right Flap) */}
            <g fill="url(#gold-foil-stroke)" filter="url(#gold-foil-emboss)" opacity="0.9">
              <circle cx="335" cy="55" r="1.5" />
              <circle cx="328" cy="58" r="0.8" />
              <circle cx="340" cy="50" r="1.0" />
              <circle cx="315" cy="140" r="1.5" />
              <circle cx="320" cy="146" r="0.8" />
              <circle cx="310" cy="135" r="1.0" />
              <circle cx="350" cy="210" r="1.2" />
              <circle cx="343" cy="216" r="0.7" />
            </g>
          </svg>
        </div>

        {/* Bottom flap */}
        <div className="absolute inset-0 z-30 pointer-events-none"
          style={{ clipPath: "polygon(0 100%, 50% 50%, 100% 100%)", background: 'linear-gradient(0deg, #3a2c16, #22180b)' }}
        >
          {/* Floral design for Bottom Flap */}
          <svg viewBox="0 0 420 270" className="absolute inset-0 w-full h-full pointer-events-none">
            <g opacity="0.8" filter="url(#gold-foil-emboss)">
              <use href="#floral-rose" x="210" y="235" transform="scale(1.3) rotate(10)" />
              <use href="#floral-rose" x="110" y="225" transform="scale(1.0) rotate(-45)" />
              <use href="#floral-rose" x="310" y="225" transform="scale(1.0) rotate(45)" />
              <use href="#floral-sprig" x="140" y="240" transform="rotate(-60) scale(0.95)" />
              <use href="#floral-sprig" x="280" y="240" transform="rotate(60) scale(0.95)" />
              <use href="#floral-sprig" x="70" y="230" transform="rotate(-40) scale(1.0)" />
              <use href="#floral-sprig" x="350" y="230" transform="rotate(40) scale(1.0)" />
              <use href="#floral-bud" x="170" y="220" transform="rotate(-15) scale(0.85)" />
              <use href="#floral-bud" x="250" y="220" transform="rotate(15) scale(0.85)" />
            </g>
            {/* Opaque Gold Speckles / Hot foil dust (Bottom Flap) */}
            <g fill="url(#gold-foil-stroke)" filter="url(#gold-foil-emboss)" opacity="0.9">
              <circle cx="160" cy="205" r="1.3" />
              <circle cx="260" cy="205" r="1.3" />
              <circle cx="210" cy="190" r="1.0" />
              <circle cx="80" cy="245" r="1.5" />
              <circle cx="340" cy="245" r="1.5" />
            </g>
          </svg>
        </div>

        {/* Card inside */}
        <motion.div
          initial={{ y: 0, zIndex: 10 }}
          animate={isOpening ? {
            y: -160, zIndex: 50,
            transition: { y: { duration: 1.2, delay: 0.7, ease: "backOut" }, zIndex: { delay: 0.4 } }
          } : { y: 0, zIndex: 10 }}
          className="absolute top-2 bottom-2 left-2 right-2 rounded-lg flex flex-col items-center justify-center text-center p-4"
          style={{ background: 'linear-gradient(145deg, #FCFAF7, #FAF8F5)', border: '1.5px solid rgba(201,168,76,0.3)' }}
        >
          <p className="font-sans-custom text-[8px] tracking-[0.4em] uppercase text-gold-dark opacity-75 mb-1">You're Invited</p>
          <div className="my-1 flex justify-center items-center">
            <img src="/couple_cartoon.jpg" className="w-16 h-auto md:w-24 object-contain" alt="traditional wedding couple" style={{ mixBlendMode: 'multiply' }} />
          </div>
          <p className="font-serif-custom text-gold-dark text-xs italic opacity-70">September 10 · 2026</p>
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
              background: 'linear-gradient(180deg, #4a381b, #22180b)',
              backfaceVisibility: "hidden"
            }}
          >
            {/* Floral design for Top Flap */}
            <svg viewBox="0 0 420 270" className="absolute inset-0 w-full h-full pointer-events-none">
              <g opacity="0.8" filter="url(#gold-foil-emboss)">
                <use href="#floral-rose" x="210" y="35" transform="scale(1.3) rotate(180)" />
                <use href="#floral-rose" x="110" y="45" transform="scale(1.0) rotate(135)" />
                <use href="#floral-rose" x="310" y="45" transform="scale(1.0) rotate(225)" />
                <use href="#floral-sprig" x="140" y="30" transform="rotate(120) scale(0.95)" />
                <use href="#floral-sprig" x="280" y="30" transform="rotate(-120) scale(0.95)" />
                <use href="#floral-sprig" x="70" y="40" transform="rotate(140) scale(1.0)" />
                <use href="#floral-sprig" x="350" y="40" transform="rotate(-140) scale(1.0)" />
                <use href="#floral-bud" x="170" y="50" transform="rotate(165) scale(0.85)" />
                <use href="#floral-bud" x="250" y="50" transform="rotate(195) scale(0.85)" />
              </g>
              {/* Opaque Gold Speckles / Hot foil dust (Top Flap) */}
              <g fill="url(#gold-foil-stroke)" filter="url(#gold-foil-emboss)" opacity="0.9">
                <circle cx="160" cy="45" r="1.3" />
                <circle cx="260" cy="45" r="1.3" />
                <circle cx="210" cy="60" r="1.0" />
                <circle cx="90" cy="25" r="1.5" />
                <circle cx="330" cy="25" r="1.5" />
              </g>
            </svg>
          </div>

          {/* Back */}
          <div className="absolute inset-0"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              background: '#160e06',
              transform: "rotateX(180deg)", backfaceVisibility: "hidden"
            }} />

          {/* Wax Seal (Outside Front clip-path to prevent clipping, rotates with top flap) */}
          <motion.div
            animate={isOpening ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 top-1/2 pointer-events-auto cursor-pointer"
            style={{
              x: "-50%",
              y: "-50%",
              transformOrigin: "center",
              backfaceVisibility: "hidden"
            }}
            onClick={(e) => { e.stopPropagation(); if (!isOpening) handleOpen(); }}
          >
            <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center relative group-hover:scale-110 transition-transform duration-300">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
                <defs>
                  {/* Gold base gradient */}
                  <radialGradient id="gold-wax-base" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#fff7d6" />
                    <stop offset="25%" stopColor="#eec765" />
                    <stop offset="60%" stopColor="#c59d3f" />
                    <stop offset="85%" stopColor="#87621f" />
                    <stop offset="100%" stopColor="#4e340a" />
                  </radialGradient>

                  {/* Bevel highlight gradient */}
                  <linearGradient id="gold-bevel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                    <stop offset="30%" stopColor="#ffd875" stopOpacity="0.3" />
                    <stop offset="70%" stopColor="#5c4210" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#2e1f03" stopOpacity="0.9" />
                  </linearGradient>

                  {/* Crest Emboss Filter for 3D engraving effect */}
                  <filter id="crest-emboss" x="-20%" y="-20%" width="140%" height="140%">
                    {/* Bottom-Right Dark Shadow */}
                    <feOffset dx="0.6" dy="0.6" in="SourceAlpha" result="offset-dark" />
                    <feGaussianBlur stdDeviation="0.5" in="offset-dark" result="blur-dark" />
                    <feFlood floodColor="#3a2503" floodOpacity="0.95" result="flood-dark" />
                    <feComposite operator="in" in="flood-dark" in2="blur-dark" result="shadow-dark" />

                    {/* Top-Left Light Highlight */}
                    <feOffset dx="-0.6" dy="-0.6" in="SourceAlpha" result="offset-light" />
                    <feGaussianBlur stdDeviation="0.4" in="offset-light" result="blur-light" />
                    <feFlood floodColor="#ffffff" floodOpacity="0.9" result="flood-light" />
                    <feComposite operator="in" in="flood-light" in2="blur-light" result="shadow-light" />

                    {/* Merge shadow, highlight, and crest */}
                    <feMerge>
                      <feMergeNode in="shadow-dark" />
                      <feMergeNode in="shadow-light" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Rim 3D Bump filter */}
                  <filter id="rim-3d" x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation="1" result="blur" />
                    <feSpecularLighting in="blur" surfaceScale="3" specularConstant="1.2" specularExponent="15" lightingColor="#ffffff" result="spec">
                      <feDistantLight azimuth="225" elevation="50" />
                    </feSpecularLighting>
                    <feComposite in="spec" in2="SourceGraphic" operator="in" result="spec-on-color" />
                    <feMerge>
                      <feMergeNode in="SourceGraphic" />
                      <feMergeNode in="spec-on-color" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base organic wax shape */}
                <path
                  d="M 50 3 C 62 2, 75 7, 85 15 C 94 24, 98 38, 97 52 C 96 66, 90 79, 79 88 C 67 96, 51 98, 37 95 C 23 91, 11 80, 6 66 C 1 52, 2 38, 9 25 C 16 12, 31 4, 50 3 Z"
                  fill="url(#gold-wax-base)"
                />

                {/* Raised outer ring border (volumetric rim) */}
                <path
                  d="M 50 7 C 60 6, 71 10, 79 18 C 87 26, 91 38, 90 50 C 89 62, 83 73, 73 81 C 63 88, 48 90, 36 87 C 24 83, 14 73, 10 61 C 6 49, 7 36, 13 25 C 19 14, 32 8, 50 7 Z"
                  fill="none"
                  stroke="url(#gold-bevel)"
                  strokeWidth="5"
                  filter="url(#rim-3d)"
                />

                {/* Flat inner stamp area (recessed circle) */}
                <path
                  d="M 50 14 C 58 14, 66 17, 72 23 C 78 29, 81 37, 81 45 C 81 53, 78 61, 72 67 C 66 73, 58 76, 50 76 C 42 76, 34 73, 28 67 C 22 61, 19 53, 19 45 C 19 37, 22 29, 28 23 C 34 17, 42 14, 50 14 Z"
                  fill="#87621f"
                  opacity="0.18"
                />

                {/* Crest group (Coat of arms) */}
                <g filter="url(#crest-emboss)">
                  {/* Crown */}
                  <path d="M 43 28 L 38 22 L 44 25 L 50 20 L 56 25 L 62 22 L 57 28 Z" fill="#FFECA8" stroke="#4e340a" strokeWidth="0.4" />
                  <circle cx="38" cy="21.5" r="0.6" fill="#ffffff" />
                  <circle cx="50" cy="19.5" r="0.6" fill="#ffffff" />
                  <circle cx="62" cy="21.5" r="0.6" fill="#ffffff" />

                  {/* Shield */}
                  <path d="M 43 30 L 57 30 C 57 30, 57 42, 50 49 C 43 42, 43 30, 43 30 Z" fill="#FFECA8" stroke="#4e340a" strokeWidth="0.5" />
                  <path d="M 44.5 31.5 L 55.5 31.5 C 55.5 31.5, 55.5 41, 50 47.5 C 44.5 41, 44.5 31.5, 44.5 31.5 Z" fill="none" stroke="#87621f" strokeWidth="0.3" />

                  {/* Detailed Lion Left */}
                  <path d="M 33 48 C 33 46, 32 45, 32 43 C 32 41, 33 40, 34 40 C 35 40, 36 41, 36 43 C 36 44, 35 45, 35 46 L 37 48 C 36 49, 36 50, 37 51 L 35 53 C 34 52, 33 50, 33 48 Z" fill="#FFECA8" stroke="#4e340a" strokeWidth="0.3" />
                  <path d="M 37 48 C 37 45, 36 43, 37 41 C 38 39, 40 38, 41 38 L 41 35 C 39 35, 38 36, 37 37 C 35 37, 34 35, 35 33 C 36 31, 38 31, 40 33 L 41 35 L 42 34 C 41 33, 40 32, 39 30 M 41 38 C 41 40, 40 42, 39 44 L 41 48" fill="none" stroke="#FFECA8" strokeWidth="0.8" strokeLinecap="round" />
                  <path d="M 34 52 C 34 54, 32 55, 30 55 C 28 55, 27 53, 28 51 C 29 49, 31 50, 33 51" fill="none" stroke="#FFECA8" strokeWidth="0.6" strokeLinecap="round" />

                  {/* Detailed Lion Right */}
                  <path d="M 67 48 C 67 46, 68 45, 68 43 C 68 41, 67 40, 66 40 C 65 40, 64 41, 64 43 C 64 44, 65 45, 65 46 L 63 48 C 64 49, 64 50, 63 51 L 65 53 C 66 52, 67 50, 67 48 Z" fill="#FFECA8" stroke="#4e340a" strokeWidth="0.3" />
                  <path d="M 63 48 C 63 45, 64 43, 63 41 C 62 39, 60 38, 59 38 L 59 35 C 61 35, 62 36, 63 37 C 65 37, 66 35, 65 33 C 64 31, 62 31, 60 33 L 59 35 L 58 34 C 59 33, 60 32, 61 30 M 59 38 C 59 40, 60 42, 61 44 L 59 48" fill="none" stroke="#FFECA8" strokeWidth="0.8" strokeLinecap="round" />
                  <path d="M 66 52 C 66 54, 68 55, 70 55 C 72 55, 73 53, 72 51 C 71 49, 69 50, 67 51" fill="none" stroke="#FFECA8" strokeWidth="0.6" strokeLinecap="round" />

                  {/* Scroll Ribbon at the bottom */}
                  <path d="M 33 52 C 40 56, 60 56, 67 52 C 65 50, 63 50, 62 50 C 56 52, 44 52, 38 50 C 37 50, 35 50, 33 52 Z" fill="#FFECA8" stroke="#4e340a" strokeWidth="0.4" />
                  <path d="M 33 52 L 30 55 L 34 56 Z M 67 52 L 70 55 L 66 56 Z" fill="#87621f" stroke="#4e340a" strokeWidth="0.3" />

                  {/* Central monogram letters N & D inside shield grid quadrants */}
                  <path d="M 46.5 34 L 46.5 43.5 M 46.5 36.5 L 50 42.5 M 50.2 34 L 50.2 43 M 45.5 34 L 47.5 34 M 49.2 43 L 51.2 43" fill="none" stroke="#4e340a" strokeWidth="0.8" strokeLinecap="round" />
                  <path d="M 50 38.5 Q 49.2 37.2 50 36.5 Q 50.8 37.2 50 38.5 Q 48.5 40 50 41.5 C 50.8 41.5 51.5 40.5 52 39.5" fill="none" stroke="#87621f" strokeWidth="0.5" strokeLinecap="round" />
                  <path d="M 52.5 34 L 52.5 43 M 52.5 34 C 52.5 34, 55.5 34, 55.5 38.5 C 55.5 43, 52.5 43, 52.5 43 M 51.5 34 L 53.5 34 M 51.5 43 L 54.5 43" fill="none" stroke="#4e340a" strokeWidth="0.8" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </motion.div>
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


    </motion.div>
  );
};

// ΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉ
// ΓöÇΓöÇ Main Invitation ΓöÇΓöÇ
// ΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉΓòÉ
const WeddingInvitation = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', status: '', guestCount: 1, message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [revealState, setRevealState] = useState('initial');
  const [isPlaying, setIsPlaying] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const audioRef = useRef(null);

  const downloadICS = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nimesh and Dasunika//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      "UID:nimesh-dasunika-wedding-2026",
      "DTSTAMP:20260731T050000Z",
      "DTSTART:20260910T023000Z",
      "DTEND:20260910T093000Z",
      "SUMMARY:Nimesh & Dasunika's Wedding Ceremony",
      "DESCRIPTION:We can't wait to celebrate together in a day filled with love\\, joy\\, and unforgettable memories. Please join us for our wedding ceremony!",
      "LOCATION:The Tea Tree Resort\\, Ella\\, Sri Lanka",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "nimesh_dasunika_wedding.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    audioRef.current = new Audio('/music.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.35; // Play at a lower, pleasant volume (35%)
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
    const duration = 5 * 1500;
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
      const finalGuestCount = formData.status === 'Accept' ? (formData.guestCount || 1) : 0;
      const dataToSave = {
        name: formData.name,
        contact: formData.contact,
        status: formData.status,
        guestCount: finalGuestCount,
        message: formData.message,
        submittedAt: new Date()
      };

      // 1. Save to Firebase (Existing)
      await addDoc(collection(db, "rsvp"), dataToSave);

      // 2. Save to Google Sheets / Excel
      // NOTE: Replace the URL below with your actual Google Apps Script Web App URL
      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbztsIdEEmahfaMQNp7iKLu256SCJKKkjeFRgUfA2H7N2ztWqXpAf2XtFqK_wlvKnGqC/exec";

      if (GOOGLE_SCRIPT_URL && !GOOGLE_SCRIPT_URL.includes("YOUR_GOOGLE_SCRIPT_URL_HERE")) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain"   // ← Fix: application/json is blocked in no-cors mode
          },
          body: JSON.stringify({
            name: formData.name,
            contact: formData.contact,
            status: formData.status,
            guestCount: finalGuestCount,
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
      setFormData({ name: '', contact: '', status: '', guestCount: 1, message: '' });
    } catch (error) {
      console.error(error);
      alert("Oops! Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {revealState === 'initial' && (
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
          style={{ background: 'linear-gradient(180deg, var(--off-white) 0%, var(--off-white-dark) 100%)' }}
        >
          {/* Floating Music Toggle */}
          <button
            onClick={togglePlay}
            className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(141,166,147,0.2)] hover:scale-110 transition-transform duration-300"
            style={{
              border: '1.5px solid rgba(141,166,147,0.4)',
              background: 'linear-gradient(145deg, rgba(252, 250, 247, 0.9), rgba(243, 239, 233, 0.9))',
              backdropFilter: 'blur(8px)'
            }}
          >
            {isPlaying ? (
              <Volume2 size={24} className="text-rose" />
            ) : (
              <VolumeX size={24} className="text-[#c9a84c] opacity-50" />
            )}
          </button>

          <FloatingParticles />
          {/* Flying Butterflies in Details Page */}
          <FlyingButterfly delay={1} startX="-10vw" startY="40vh" pathX={['-10vw', '25vw', '55vw', '85vw', '110vw']} pathY={['40vh', '25vh', '50vh', '30vh', '45vh']} />
          <FlyingButterfly delay={7} startX="110vw" startY="70vh" pathX={['110vw', '80vw', '55vw', '20vw', '-10vw']} pathY={['70vh', '40vh', '65vh', '35vh', '50vh']} />
          <FlyingButterfly delay={4} startX="-10vw" startY="60vh" pathX={['-10vw', '30vw', '65vw', '95vw', '110vw']} pathY={['60vh', '45vh', '75vh', '50vh', '35vh']} />
          <FlyingButterfly className="hidden md:block" delay={10} startX="110vw" startY="20vh" pathX={['110vw', '85vw', '55vw', '25vw', '-10vw']} pathY={['20vh', '45vh', '15vh', '50vh', '30vh']} />
          <FlyingButterfly className="hidden md:block" delay={13} startX="-10vw" startY="15vh" pathX={['-10vw', '35vw', '60vw', '85vw', '110vw']} pathY={['15vh', '35vh', '55vh', '20vh', '40vh']} />
          <FlyingButterfly className="hidden md:block" delay={16} startX="110vw" startY="50vh" pathX={['110vw', '75vw', '45vw', '15vw', '-10vw']} pathY={['50vh', '60vh', '35vh', '55vh', '40vh']} />

          {/* ── HERO ── */}
          <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            <div className="absolute inset-0"
              style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(141,166,147,0.1) 0%, transparent 70%)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <Mandala size={700} opacity={0.16} color="#dfb64c" spin />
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
                className="font-sans-custom text-[10px] md:text-xs uppercase tracking-[0.4em] text-green-dark font-semibold opacity-90 mb-6"
              >
                You are cordially invited
              </motion.p>

              {/* Couple image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1.2 }}
                className="mb-8 flex justify-center"
              >
                <img
                  src="/couple_cartoon.jpg"
                  alt="Nimesh & Dasunika"
                  className="w-48 h-auto md:w-60 object-contain mx-auto"
                  style={{ mixBlendMode: 'multiply' }}
                />
              </motion.div>

              {/* Names */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 1 }}
                className="font-display text-4xl sm:text-5xl md:text-8xl lg:text-9xl shimmer-text leading-none mb-3"
              >
                Nimesh & Dasunika
              </motion.h1>

              <GoldDivider />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="font-serif-custom text-lg md:text-xl italic text-green-dark opacity-75 tracking-wider"
              >
                Thursday, September 10, 2026
              </motion.p>
              <p className="font-sans-custom text-[10px] tracking-[0.3em] uppercase text-green-dark font-semibold opacity-85 mt-2">
                Celebrating our love story
              </p>

              {/* Scroll cue */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-12"
              >
                <ChevronDown size={20} className="text-green-dark opacity-35" />
              </motion.div>
            </motion.div>
          </section>

          {/* ── COUPLE INTRODUCTION ── */}
          <section className="relative py-24 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, var(--off-white) 0%, var(--off-white-dark) 100%)' }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Mandala size={700} opacity={0.16} color="#dfb64c" spin />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="relative z-10 max-w-5xl mx-auto"
            >
              <div className="text-center mb-16">
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark font-semibold opacity-90 mb-3">
                  Together in love
                </p>
                <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-3">
                  The Couple
                </h2>
                <GoldDivider />

                {/* Couple Cartoon Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="mt-8 flex justify-center"
                >
                  <img
                    src="/couple_cartoon.jpg"
                    alt="Nimesh & Dasunika"
                    className="w-48 h-auto md:w-60 object-contain mx-auto"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                </motion.div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                {/* Groom Card */}
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="glass-card p-10 text-center flex-1 max-w-xs transition-all duration-500"
                >
                  <p className="font-sans-custom text-[8px] uppercase tracking-[0.35em] text-rose font-medium mb-4">
                    Beloved Son of
                  </p>
                  <p className="font-sans-custom text-[11px] uppercase tracking-[0.2em] text-green-dark font-medium opacity-90 mb-6">
                    Mr. and Mrs. Wijesundara
                  </p>
                  <div className="h-px w-16 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), transparent)' }} />
                  <h3 className="font-display text-5xl md:text-6xl shimmer-text leading-tight">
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
                    background: 'linear-gradient(135deg, var(--green-dark), var(--green-light))',
                    boxShadow: '0 0 40px rgba(141,166,147,0.25), 0 0 80px rgba(141,166,147,0.1)'
                  }}
                >
                  <span className="font-display text-3xl text-white leading-none">&</span>
                </motion.div>

                {/* Bride Card */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="glass-card p-10 text-center flex-1 max-w-xs transition-all duration-500"
                >
                  <p className="font-sans-custom text-[8px] uppercase tracking-[0.35em] text-rose font-medium mb-4">
                    Beloved Daughter of
                  </p>
                  <p className="font-sans-custom text-[11px] uppercase tracking-[0.2em] text-green-dark font-medium opacity-90 mb-6">
                    Mr. and Mrs. Dissanayaka
                  </p>
                  <div className="h-px w-16 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), transparent)' }} />
                  <h3 className="font-display text-5xl md:text-6xl shimmer-text leading-tight">
                    Dasunika
                  </h3>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* ── COUNTDOWN ── */}
          <section className="relative py-20 px-6 text-center overflow-hidden"
            style={{ background: 'linear-gradient(180deg, var(--off-white) 0%, var(--off-white-dark) 50%, var(--off-white) 100%)' }}>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none opacity-[0.16]">
              <Mandala size={400} opacity={1} color="#dfb64c" />
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-[0.16]">
              <Mandala size={400} opacity={1} color="#dfb64c" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark font-semibold opacity-90 mb-6">
                Counting down to the big day
              </p>
              <Countdown date={new Date("2026-09-10T10:00:00")} renderer={renderer} />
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
              <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark font-semibold opacity-90 mb-3">
                Join us for
              </p>
              <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-3">
                Wedding Ceremony
              </h2>
              <GoldDivider />

              <div className="grid md:grid-cols-3 gap-8 mt-12 mb-14">
                {[
                  { Icon: Calendar, label: 'Date', value: 'September 10, 2026' },
                  { Icon: Clock, label: 'Time', value: '08:00 AM Onwards' },
                  { Icon: MapPin, label: 'Location', value: 'Ella' },
                ].map(({ Icon, label, value }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.7 }}
                    className="glass-card p-8 group transition-all duration-500"
                  >
                    <div className="w-12 h-12 mx-auto mb-5 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(212,146,146,0.1)', border: '1px solid rgba(212,146,146,0.2)' }}>
                      <Icon size={20} className="text-rose group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="font-sans-custom text-[9px] uppercase tracking-[0.35em] text-green-dark font-semibold opacity-85 mb-3">
                      {label}
                    </p>
                    <p className="font-serif-custom text-xl text-green-dark font-medium">
                      {value}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col items-center justify-center gap-6 max-w-sm mx-auto mt-6">
                <motion.a
                  href="https://maps.app.goo.gl/TeNUFhHxwHUs887G7"
                  target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="glow-btn w-full inline-flex items-center justify-center gap-3 text-white py-4 rounded-full font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium shadow-[0_0_40px_rgba(212,146,146,0.3)]"
                  style={{ background: 'linear-gradient(135deg, var(--rose-dark), var(--rose), var(--rose-dark))' }}
                >
                  <MapPin size={14} />
                  Get Directions
                </motion.a>

                {/* Add to Calendar Card Component */}
                <div className="w-full glass-card border border-green-light/20 rounded-2xl overflow-hidden shadow-sm transition-all duration-300">
                  {/* Card Header (clickable to toggle) */}
                  <div
                    onClick={() => setCalendarOpen(!calendarOpen)}
                    className="flex items-center justify-between p-4 cursor-pointer hover:bg-green-light/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gold/15 border border-gold/30">
                        <Calendar size={18} className="text-gold" />
                      </div>
                      {/* Labels */}
                      <div className="text-left">
                        <p className="font-serif-custom text-base font-semibold text-green-dark">Add to Calendar</p>
                        <p className="font-sans-custom text-[9px] text-green-dark/60 tracking-wider">Save the date to your calendar</p>
                      </div>
                    </div>
                    {/* Toggle Button */}
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-dark/5 text-green-dark">
                      {calendarOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  {/* Dropdown Options */}
                  <AnimatePresence>
                    {calendarOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-green-light/10 overflow-hidden"
                      >
                        <div className="p-2 space-y-1">
                          {/* Google Calendar */}
                          <a
                            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Nimesh+%26+Dasunika%27s+Wedding+Ceremony&dates=20260910T023000Z/20260910T093000Z&details=We+can%27t+wait+to+celebrate+together+in+a+day+filled+with+love%2C+joy%2C+and+unforgettable+memories.+Please+join+us+for+our+wedding+ceremony%21&location=The+Tea+Tree+Resort%2C+Ella%2C+Sri+Lanka"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-green-light/10 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              {/* Google Calendar SVG */}
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-6 h-6">
                                <rect x="6" y="6" width="36" height="36" rx="8" fill="#fff" stroke="#4285F4" strokeWidth="3" />
                                <rect x="6" y="6" width="36" height="12" rx="4" fill="#4285F4" />
                                <text x="24" y="34" fill="#1A73E8" fontSize="18" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">31</text>
                              </svg>
                              <span className="font-serif-custom text-sm font-medium text-green-dark">Google Calendar</span>
                            </div>
                            <ChevronRight size={16} className="text-green-dark/45" />
                          </a>

                          {/* Apple Calendar / Outlook */}
                          <button
                            onClick={downloadICS}
                            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-green-light/10 transition-colors text-left"
                          >
                            <div className="flex items-center gap-3">
                              {/* Apple Calendar SVG */}
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-6 h-6">
                                <rect x="6" y="6" width="36" height="36" rx="8" fill="#ff3b30" />
                                <rect x="6" y="18" width="36" height="24" rx="4" fill="#fff" />
                                <text x="24" y="36" fill="#000" fontSize="18" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">17</text>
                              </svg>
                              <span className="font-serif-custom text-sm font-medium text-green-dark">Apple Calendar / Outlook</span>
                            </div>
                            <ChevronRight size={16} className="text-green-dark/45" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ── VENUE ── */}
          <section className="relative py-24 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, var(--off-white) 0%, var(--off-white-dark) 100%)' }}>
            <div className="absolute top-0 left-0 pointer-events-none -translate-x-1/3 -translate-y-1/3 opacity-[0.16]">
              <Mandala size={500} opacity={1} color="#dfb64c" spin />
            </div>
            <div className="absolute bottom-0 right-0 pointer-events-none translate-x-1/3 translate-y-1/3 opacity-[0.16]">
              <Mandala size={500} opacity={1} color="#dfb64c" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="relative z-10 max-w-6xl mx-auto"
            >
              <div className="text-center mb-16">
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark font-semibold opacity-90 mb-3">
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
                    <p className="font-sans-custom text-[9px] uppercase tracking-[0.35em] text-rose font-medium mb-3">
                      The Venue
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl md:text-6xl shimmer-text leading-tight mb-4">
                      The Tea Tree Resort
                    </h3>
                    <div className="flex items-start gap-3 mb-4">
                      <MapPin size={16} className="text-green-dark mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-serif-custom text-xl text-green-dark font-medium italic">Ella,</p>
                        <p className="font-serif-custom text-xl text-green-dark font-medium italic">Sri Lanka.</p>
                      </div>
                    </div>
                    <p className="font-serif-custom text-sm italic text-green-dark opacity-85 leading-relaxed mb-8">
                      We can't wait to celebrate together in a day filled with love, joy, and unforgettable memories.
                    </p>
                  </div>

                  <motion.a
                    href="https://maps.app.goo.gl/TeNUFhHxwHUs887G7"
                    target="_blank" rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="glow-btn inline-flex items-center gap-3 text-white px-8 py-4 rounded-full font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium self-start shadow-[0_0_40px_rgba(212,146,146,0.3)]"
                    style={{ background: 'linear-gradient(135deg, var(--rose-dark), var(--rose), var(--rose-dark))' }}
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
                      border: '1.5px solid rgba(141,166,147,0.35)',
                      boxShadow: '0 30px 80px rgba(22,50,32,0.1)'
                    }}
                  >
                    {/* Gold arch top glow */}
                    <div className="absolute top-0 left-0 right-0 h-1 z-10"
                      style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
                    <iframe
                      title="Venue Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.84!2d80.9917!3d6.8278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae4616d7b4e8b1b%3A0x5e5e5e5e5e5e5e5e!2sBandarawela%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1620000000000"
                      width="100%"
                      height="420"
                      style={{ border: 0, display: 'block', filter: 'grayscale(0.2) contrast(1.1) brightness(0.95)' }}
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
            style={{ background: 'linear-gradient(180deg, var(--off-white-dark) 0%, var(--off-white) 100%)' }}>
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
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-rose font-medium mb-3">
                  Your presence matters
                </p>
                <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-2">
                  RSVP
                </h2>
                <GoldDivider />
                <p className="font-serif-custom text-sm italic text-green-dark opacity-85 mt-2">
                  Kindly respond by August 30, 2026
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
                    <Heart size={40} className="text-rose mx-auto mb-4 animate-pulse" />
                    <h3 className="font-display text-4xl gold-text mb-3">
                      {submitted === 'accept' ? "We can't wait!" : 'We understand'}
                    </h3>
                    <p className="font-serif-custom italic text-green-dark opacity-75 text-sm">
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
                              ? 'border border-rose bg-[rgba(212,146,146,0.1)] text-rose font-semibold'
                              : 'border border-green-light/20 text-green-dark/50 hover:border-rose/40 hover:text-rose'}`}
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

                    <AnimatePresence>
                      {formData.status === 'Accept' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-2 text-left overflow-hidden"
                        >
                          <label className="font-sans-custom text-[9px] uppercase tracking-[0.2em] text-green-dark/70 block pl-1">
                            Number of Guests
                          </label>
                          <div className="flex items-center justify-between border border-green-light/20 bg-white rounded-xl p-2">
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, guestCount: Math.max(1, (formData.guestCount || 1) - 1) })}
                              className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-dark/5 hover:bg-rose/10 text-green-dark hover:text-rose transition-colors duration-200"
                            >
                              <span className="text-lg font-semibold">-</span>
                            </button>
                            <span className="font-sans-custom text-sm font-bold text-green-dark px-6">
                              {formData.guestCount || 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, guestCount: Math.min(10, (formData.guestCount || 1) + 1) })}
                              className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-dark/5 hover:bg-rose/10 text-green-dark hover:text-rose transition-colors duration-200"
                            >
                              <span className="text-lg font-semibold">+</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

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
                      className="glow-btn w-full py-4 rounded-xl font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium text-white transition-all shadow-[0_0_30px_rgba(212,146,146,0.3)]"
                      style={{ background: 'linear-gradient(135deg, var(--rose-dark), var(--rose), var(--rose-dark))' }}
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
            style={{ borderTop: '1.5px solid rgba(141, 166, 147, 0.2)' }}>
            <p className="font-display text-2xl sm:text-3xl gold-text mb-2">Nimesh & Dasunika</p>
            <p className="font-sans-custom text-[9px] tracking-[0.4em] uppercase text-[#c9a84c]">
              © 2026 · Forever Begins
            </p>
          </footer>
        </motion.div>
      )}
    </>
  );
};

export default WeddingInvitation;