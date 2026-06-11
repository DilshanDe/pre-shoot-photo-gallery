import React, { useState, useEffect, useRef } from 'react';
import Countdown from 'react-countdown';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, Heart, ChevronDown, Volume2, VolumeX } from 'lucide-react';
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
const FlyingButterfly = ({ delay = 0, startX = '-10vw', startY = '30vh', pathX, pathY }) => {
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
      className="butterfly-3d"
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

// ── Gate Garden Transition ──
const GateGardenTransition = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4500); // Transition out after 4.5s
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="gate-transition"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 z-50 overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(180deg, #DFEBF6 0%, #FCFAF7 100%)' }}
    >
      {/* 1. Sky & Background Clouds */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft, moving clouds in the background */}
        <motion.div
          animate={{ x: [-25, 25, -25], y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
          className="absolute top-[10%] left-[5%] w-96 h-40 rounded-full realistic-cloud opacity-45"
        />
        <motion.div
          animate={{ x: [35, -35, 35], y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 24, ease: "easeInOut" }}
          className="absolute top-[35%] right-[5%] w-80 h-32 rounded-full realistic-cloud opacity-40"
        />
        <motion.div
          animate={{ x: [-20, 20, -20], y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
          className="absolute bottom-[20%] left-[15%] w-[450px] h-48 rounded-full realistic-cloud opacity-35"
        />
        <motion.div
          animate={{ x: [30, -30, 30], y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
          className="absolute bottom-[10%] right-[10%] w-[380px] h-40 rounded-full realistic-cloud opacity-45"
        />
      </div>

      {/* Butterflies Fluttering in Gate screen */}
      <FlyingButterfly delay={1.8} startX="-10vw" startY="50vh" pathX={['-10vw', '25vw', '50vw', '80vw', '110vw']} pathY={['50vh', '30vh', '45vh', '25vh', '40vh']} />
      <FlyingButterfly delay={2.5} startX="110vw" startY="70vh" pathX={['110vw', '80vw', '55vw', '25vw', '-10vw']} pathY={['70vh', '45vh', '60vh', '35vh', '50vh']} />
      <FlyingButterfly delay={2.0} startX="-10vw" startY="20vh" pathX={['-10vw', '30vw', '60vw', '90vw', '110vw']} pathY={['20vh', '40vh', '15vh', '50vh', '30vh']} />
      <FlyingButterfly delay={3.2} startX="110vw" startY="30vh" pathX={['110vw', '75vw', '40vw', '15vw', '-10vw']} pathY={['30vh', '60vh', '25vh', '45vh', '20vh']} />

      {/* 2. 3D Gate Layout with Pillars */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        {/* Left Stone/Marble Pillar */}
        <div className="hidden md:flex flex-col w-[30px] h-[82vh] mr-[-2px] relative z-30" style={{ transform: 'translateZ(10px)' }}>
          {/* Cap */}
          <div className="w-full h-[15px] pillar-cap rounded-t-sm" />
          {/* Shaft */}
          <div className="w-full flex-1 pillar-shaft" />
          {/* Base */}
          <div className="w-full h-[25px] pillar-base rounded-b-sm" />
        </div>

        {/* Gate Frame Container with 3D Perspective */}
        <div className="relative w-[310px] md:w-[450px] h-[75vh] flex overflow-visible gate-container-3d">

          {/* Left Gate Door */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: -105 }}
            transition={{ delay: 1.4, duration: 2.3, ease: [0.25, 1, 0.5, 1] }}
            className="w-1/2 h-full border-r border-[#c9a84c]/20 flex items-center justify-end pr-0"
            style={{
              transformOrigin: 'left center',
              boxShadow: 'inset -5px 0 15px rgba(0,0,0,0.1)'
            }}
          >
            {/* Detailed SVG Gate (Left Half) */}
            <svg className="w-full h-full text-[#c9a84c]" viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="iron-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e3324" />
                  <stop offset="50%" stopColor="#112015" />
                  <stop offset="100%" stopColor="#070c08" />
                </linearGradient>
                <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#faf0d8" />
                  <stop offset="50%" stopColor="#c9a84c" />
                  <stop offset="100%" stopColor="#7a5f1c" />
                </linearGradient>
              </defs>
              {/* Outer Frame */}
              <rect x="0" y="0" width="6" height="200" fill="url(#iron-grad)" />
              <rect x="0" y="0" width="100" height="6" fill="url(#iron-grad)" />
              <rect x="0" y="194" width="100" height="6" fill="url(#iron-grad)" />
              <rect x="94" y="0" width="6" height="200" fill="url(#iron-grad)" />
              <rect x="0" y="97" width="100" height="5" fill="url(#iron-grad)" />

              {/* Vertical Bars */}
              {[18, 30, 42, 54, 66, 78].map((x) => (
                <g key={x}>
                  <rect x={x} y="6" width="3" height="188" fill="url(#iron-grad)" />
                  {/* Gold spear tips on top */}
                  <path d={`M${x - 1.5},6 L${x + 1.5},-3 L${x + 4.5},6 Z`} fill="url(#gold-grad)" />
                  <circle cx={x + 1.5} cy="2" r="1.2" fill="#faf0d8" />
                </g>
              ))}

              {/* Ornate Gold Scrolls & Details */}
              <path d="M6,40 Q35,15 64,40 Q35,65 6,40" stroke="url(#gold-grad)" strokeWidth="1.2" fill="none" />
              <path d="M6,160 Q35,135 64,160 Q35,185 6,160" stroke="url(#gold-grad)" strokeWidth="1.2" fill="none" />

              {/* Center Heart-like swirls */}
              <path d="M6,97 C 25,60 50,60 50,97 C 50,134 25,134 6,97" stroke="url(#gold-grad)" strokeWidth="1.5" fill="none" />
              <path d="M94,97 C 75,60 50,60 50,97 C 50,134 75,134 94,97" stroke="url(#gold-grad)" strokeWidth="1.5" fill="none" />

              {/* Minor decorative scrolls */}
              <path d="M18,30 C30,30 42,50 30,60" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
              <path d="M78,30 C66,30 54,50 66,60" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
              <path d="M18,170 C30,170 42,150 30,140" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
              <path d="M78,170 C66,170 54,150 66,140" stroke="#c9a84c" strokeWidth="0.8" fill="none" />

              {/* Heavy Center Lock Box & Latch Handle */}
              <rect x="86" y="86" width="14" height="22" rx="2" fill="url(#gold-grad)" stroke="#5c4410" strokeWidth="0.5" />
              <circle cx="93" cy="97" r="2.2" fill="#111" />
              {/* Handle rotates to unlock */}
              <motion.g
                initial={{ rotate: 0 }}
                animate={{ rotate: -35 }}
                transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
                style={{ transformOrigin: '93px 97px' }}
              >
                <path d="M93,97 L85,103" stroke="url(#iron-grad)" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="85" cy="103" r="1.5" fill="#faf0d8" />
              </motion.g>
            </svg>
          </motion.div>

          {/* Right Gate Door */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: 105 }}
            transition={{ delay: 1.4, duration: 2.3, ease: [0.25, 1, 0.5, 1] }}
            className="w-1/2 h-full border-l border-[#c9a84c]/20 flex items-center justify-start pl-0"
            style={{
              transformOrigin: 'right center',
              boxShadow: 'inset 5px 0 15px rgba(0,0,0,0.1)'
            }}
          >
            {/* Detailed SVG Gate (Right Half - Mirrored) */}
            <svg className="w-full h-full text-[#c9a84c]" viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'scaleX(-1)' }}>
              <rect x="0" y="0" width="6" height="200" fill="url(#iron-grad)" />
              <rect x="0" y="0" width="100" height="6" fill="url(#iron-grad)" />
              <rect x="0" y="194" width="100" height="6" fill="url(#iron-grad)" />
              <rect x="94" y="0" width="6" height="200" fill="url(#iron-grad)" />
              <rect x="0" y="97" width="100" height="5" fill="url(#iron-grad)" />

              {[18, 30, 42, 54, 66, 78].map((x) => (
                <g key={x}>
                  <rect x={x} y="6" width="3" height="188" fill="url(#iron-grad)" />
                  <path d={`M${x - 1.5},6 L${x + 1.5},-3 L${x + 4.5},6 Z`} fill="url(#gold-grad)" />
                  <circle cx={x + 1.5} cy="2" r="1.2" fill="#faf0d8" />
                </g>
              ))}

              <path d="M6,40 Q35,15 64,40 Q35,65 6,40" stroke="url(#gold-grad)" strokeWidth="1.2" fill="none" />
              <path d="M6,160 Q35,135 64,160 Q35,185 6,160" stroke="url(#gold-grad)" strokeWidth="1.2" fill="none" />

              <path d="M6,97 C 25,60 50,60 50,97 C 50,134 25,134 6,97" stroke="url(#gold-grad)" strokeWidth="1.5" fill="none" />
              <path d="M94,97 C 75,60 50,60 50,97 C 50,134 75,134 94,97" stroke="url(#gold-grad)" strokeWidth="1.5" fill="none" />

              <path d="M18,30 C30,30 42,50 30,60" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
              <path d="M78,30 C66,30 54,50 66,60" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
              <path d="M18,170 C30,170 42,150 30,140" stroke="#c9a84c" strokeWidth="0.8" fill="none" />
              <path d="M78,170 C66,170 54,150 66,140" stroke="#c9a84c" strokeWidth="0.8" fill="none" />

              {/* Secondary Lock detail */}
              <rect x="86" y="86" width="14" height="22" rx="2" fill="url(#gold-grad)" stroke="#5c4410" strokeWidth="0.5" />
              <circle cx="93" cy="97" r="2.2" fill="#111" />
              <motion.g
                initial={{ rotate: 0 }}
                animate={{ rotate: -35 }}
                transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
                style={{ transformOrigin: '93px 97px' }}
              >
                <path d="M93,97 L85,103" stroke="url(#iron-grad)" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="85" cy="103" r="1.5" fill="#faf0d8" />
              </motion.g>
            </svg>
          </motion.div>
        </div>

        {/* Right Stone/Marble Pillar */}
        <div className="hidden md:flex flex-col w-[30px] h-[82vh] ml-[-2px] relative z-30" style={{ transform: 'translateZ(10px)' }}>
          {/* Cap */}
          <div className="w-full h-[15px] pillar-cap rounded-t-sm" />
          {/* Shaft */}
          <div className="w-full flex-1 pillar-shaft" />
          {/* Base */}
          <div className="w-full h-[25px] pillar-base rounded-b-sm" />
        </div>
      </div>

      {/* 3. Walking Couple Silhouette */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0, y: 30 }}
        animate={{ scale: 1.05, opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 2.2, ease: "easeOut" }}
        className="absolute z-10 flex flex-col items-center justify-center text-center px-6"
      >
        <div className="relative w-44 h-60 md:w-52 md:h-68 mb-4">
          <div className="absolute inset-0 bg-gradient-to-t from-rose-light to-transparent opacity-20 blur-xl rounded-full" />
          <img
            src="/couple_silhouette.png"
            alt="Wedding Couple"
            className="w-full h-full object-contain"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.4em' }}
          animate={{ opacity: 1, letterSpacing: '0.25em' }}
          transition={{ delay: 2.4, duration: 1 }}
          className="font-serif-custom text-xs uppercase text-[#8da693] opacity-80 mb-2"
        >
          Two Hearts · One Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 1 }}
          className="font-display text-4xl md:text-5xl text-rose mb-2"
        >
          Nimesh & Dasunika
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent my-1"
        />
      </motion.div>

      {/* 4. Foreground Parting Clouds */}
      {/* Left Foreground Cluster */}
      <motion.div
        initial={{ x: '0%', opacity: 1 }}
        animate={{ x: '-110%', opacity: 0 }}
        transition={{ delay: 1.3, duration: 2.3, ease: [0.25, 1, 0.5, 1] }}
        className="absolute inset-y-0 left-0 w-[60%] z-45 pointer-events-none"
      >
        {/* Layer 1: Shadow Base */}
        <div className="absolute top-[8%] left-[-15%] w-80 h-80 rounded-full realistic-cloud-shadow" />
        <div className="absolute top-[28%] right-[5%] w-72 h-72 rounded-full realistic-cloud-shadow" />
        <div className="absolute top-[48%] left-[-20%] w-96 h-96 rounded-full realistic-cloud-shadow" />
        <div className="absolute bottom-[-15%] right-[-10%] w-80 h-80 rounded-full realistic-cloud-shadow" />

        {/* Layer 2: Main Cloud Body */}
        <div className="absolute top-[10%] left-[-10%] w-72 h-72 rounded-full realistic-cloud" />
        <div className="absolute top-[30%] right-[-5%] w-64 h-64 rounded-full realistic-cloud" />
        <div className="absolute top-[50%] left-[-15%] w-80 h-80 rounded-full realistic-cloud" />
        <div className="absolute bottom-[-10%] right-[-5%] w-72 h-72 rounded-full realistic-cloud" />

        {/* Layer 3: Sunlight Highlights */}
        <div className="absolute top-[7%] left-[-5%] w-60 h-60 rounded-full realistic-cloud-highlight" />
        <div className="absolute top-[27%] right-[2%] w-52 h-52 rounded-full realistic-cloud-highlight" />
        <div className="absolute top-[46%] left-[-10%] w-64 h-64 rounded-full realistic-cloud-highlight" />
        <div className="absolute bottom-[-13%] right-[2%] w-56 h-56 rounded-full realistic-cloud-highlight" />
      </motion.div>

      {/* Right Foreground Cluster */}
      <motion.div
        initial={{ x: '0%', opacity: 1 }}
        animate={{ x: '110%', opacity: 0 }}
        transition={{ delay: 1.3, duration: 2.3, ease: [0.25, 1, 0.5, 1] }}
        className="absolute inset-y-0 right-0 w-[60%] z-45 pointer-events-none"
      >
        {/* Layer 1: Shadow Base */}
        <div className="absolute top-[8%] right-[-15%] w-80 h-80 rounded-full realistic-cloud-shadow" />
        <div className="absolute top-[28%] left-[5%] w-72 h-72 rounded-full realistic-cloud-shadow" />
        <div className="absolute top-[48%] right-[-20%] w-96 h-96 rounded-full realistic-cloud-shadow" />
        <div className="absolute bottom-[-15%] left-[-10%] w-80 h-80 rounded-full realistic-cloud-shadow" />

        {/* Layer 2: Main Cloud Body */}
        <div className="absolute top-[10%] right-[-10%] w-72 h-72 rounded-full realistic-cloud" />
        <div className="absolute top-[30%] left-[-5%] w-64 h-64 rounded-full realistic-cloud" />
        <div className="absolute top-[50%] right-[-15%] w-80 h-80 rounded-full realistic-cloud" />
        <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 rounded-full realistic-cloud" />

        {/* Layer 3: Sunlight Highlights */}
        <div className="absolute top-[7%] right-[-5%] w-60 h-60 rounded-full realistic-cloud-highlight" />
        <div className="absolute top-[27%] left-[2%] w-52 h-52 rounded-full realistic-cloud-highlight" />
        <div className="absolute top-[46%] right-[-10%] w-64 h-64 rounded-full realistic-cloud-highlight" />
        <div className="absolute bottom-[-13%] left-[2%] w-56 h-56 rounded-full realistic-cloud-highlight" />
      </motion.div>

      {/* SVG Turbulence Filter for Realistic Clouds */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="cloud-distortion">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="90" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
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
    setTimeout(() => setRevealState('gate-reveal'), 2800);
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
        <h1 className="font-display text-5xl md:text-7xl shimmer-text">Nimesh & Dasunika</h1>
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
          style={{ clipPath: "polygon(0 0, 50% 50%, 0 100%)", background: 'linear-gradient(135deg, #2b1f0e, #4a381b)' }} />
        <div className="absolute inset-0 z-20 pointer-events-none"
          style={{ clipPath: "polygon(100% 0, 50% 50%, 100% 100%)", background: 'linear-gradient(225deg, #2b1f0e, #4a381b)' }} />

        {/* Bottom flap */}
        <div className="absolute inset-0 z-30 pointer-events-none"
          style={{ clipPath: "polygon(0 100%, 50% 50%, 100% 100%)", background: 'linear-gradient(0deg, #3a2c16, #22180b)' }} />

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
          <p className="font-sans-custom text-[8px] tracking-[0.4em] uppercase text-gold-dark opacity-75 mb-2">You're Invited</p>
          <div className="flex gap-3 my-2">
            <div className="relative">
              <img src="/groom.png" className="w-16 h-22 md:w-20 md:h-28 object-cover rounded-md shadow-lg" alt="groom"
                style={{ border: '1.5px solid rgba(212,146,146,0.4)' }} />
            </div>
            <div className="flex items-center">
              <span className="font-display text-3xl text-[#c9a84c]">&</span>
            </div>
            <div className="relative">
              <img src="/bride.png" className="w-16 h-22 md:w-20 md:h-28 object-cover rounded-md shadow-lg" alt="bride"
                style={{ border: '1.5px solid rgba(212,146,146,0.4)' }} />
            </div>
          </div>
          <p className="font-serif-custom text-gold-dark text-xs italic opacity-70 mt-1">September 10 · 2026</p>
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
                  background: 'radial-gradient(circle at 35% 35%, #f0d583, #8a6a20)',
                  border: '2px solid rgba(201,168,76,0.5)',
                  boxShadow: '0 4px 20px rgba(42,30,15,0.4), inset 0 1px 0 rgba(201,168,76,0.2)'
                }}>
                <span className="font-display text-[#faf8f5] text-2xl leading-none pb-1">N&D</span>
              </div>
            </motion.div>
          </div>
          {/* Back */}
          <div className="absolute inset-0"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 50%)",
              background: '#160e06',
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

        {revealState === 'gate-reveal' && (
          <GateGardenTransition
            onComplete={() => setRevealState('details')}
          />
        )}
      </AnimatePresence>

      {revealState === 'details' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.3 }}
          className="min-h-screen relative"
          style={{ background: 'linear-gradient(180deg, #FCFAF7 0%, #F3EFE9 100%)' }}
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
          <FlyingButterfly delay={10} startX="110vw" startY="20vh" pathX={['110vw', '85vw', '55vw', '25vw', '-10vw']} pathY={['20vh', '45vh', '15vh', '50vh', '30vh']} />
          <FlyingButterfly delay={13} startX="-10vw" startY="15vh" pathX={['-10vw', '35vw', '60vw', '85vw', '110vw']} pathY={['15vh', '35vh', '55vh', '20vh', '40vh']} />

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
                className="font-sans-custom text-[10px] md:text-xs uppercase tracking-[0.4em] text-green-dark opacity-65 mb-6"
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
                      style={{ background: 'linear-gradient(135deg, var(--rose), transparent)' }} />
                    <img src="/groom.png" alt="groom"
                      className="w-24 h-32 md:w-32 md:h-44 object-cover rounded-2xl relative z-10"
                      style={{ border: '1.5px solid rgba(141,166,147,0.35)', boxShadow: '0 20px 60px rgba(22,50,32,0.1)' }} />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
                  className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full"
                  style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--green-light))', boxShadow: '0 0 30px rgba(141,166,147,0.25)' }}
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
                      style={{ background: 'linear-gradient(225deg, var(--rose), transparent)' }} />
                    <img src="/bride.png" alt="bride"
                      className="w-24 h-32 md:w-32 md:h-44 object-cover rounded-2xl relative z-10"
                      style={{ border: '1.5px solid rgba(141,166,147,0.35)', boxShadow: '0 20px 60px rgba(22,50,32,0.1)' }} />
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
                className="font-serif-custom text-lg md:text-xl italic text-green-dark opacity-75 tracking-wider"
              >
                Thursday, September 10, 2026
              </motion.p>
              <p className="font-sans-custom text-[10px] tracking-[0.3em] uppercase text-green-dark opacity-45 mt-2">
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
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark opacity-65 mb-3">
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
                  className="glass-card p-10 text-center flex-1 max-w-xs transition-all duration-500"
                >
                  <p className="font-sans-custom text-[8px] uppercase tracking-[0.35em] text-rose font-medium mb-4">
                    Beloved Son of
                  </p>
                  <p className="font-sans-custom text-[11px] uppercase tracking-[0.2em] text-green-dark opacity-75 mb-6">
                    Mr. and Mrs. Wijesundara
                  </p>
                  <div className="h-px w-16 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), transparent)' }} />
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
                  <p className="font-sans-custom text-[11px] uppercase tracking-[0.2em] text-green-dark opacity-75 mb-6">
                    Mr. and Mrs. Dissanayaka
                  </p>
                  <div className="h-px w-16 mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, var(--rose), transparent)' }} />
                  <h3 className="font-display text-6xl shimmer-text leading-tight">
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
              <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark opacity-65 mb-6">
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
              <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark opacity-65 mb-3">
                Join us for
              </p>
              <h2 className="font-serif-custom text-4xl md:text-5xl font-light gold-text mb-3">
                Wedding Ceremony
              </h2>
              <GoldDivider />

              <div className="grid md:grid-cols-3 gap-8 mt-12 mb-14">
                {[
                  { Icon: Calendar, label: 'Date', value: 'September 10, 2026' },
                  { Icon: Clock, label: 'Time', value: '10:00 AM Onwards' },
                  { Icon: MapPin, label: 'Location', value: 'Bandarawela' },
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
                    <p className="font-sans-custom text-[9px] uppercase tracking-[0.35em] text-green-dark opacity-55 mb-3">
                      {label}
                    </p>
                    <p className="font-serif-custom text-xl text-green-dark font-light">
                      {value}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="https://maps.app.goo.gl/TeNUFhHxwHUs887G7"
                target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="glow-btn inline-flex items-center gap-3 text-white px-10 py-4 rounded-full font-sans-custom text-[11px] uppercase tracking-[0.3em] font-medium shadow-[0_0_40px_rgba(212,146,146,0.3)]"
                style={{ background: 'linear-gradient(135deg, var(--rose-dark), var(--rose), var(--rose-dark))' }}
              >
                <MapPin size={14} />
                Get Directions
              </motion.a>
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
                <p className="font-sans-custom text-[10px] uppercase tracking-[0.4em] text-green-dark opacity-65 mb-3">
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
                    <h3 className="font-display text-5xl md:text-6xl shimmer-text leading-tight mb-4">
                      The Tea Tree Resort
                    </h3>
                    <div className="flex items-start gap-3 mb-4">
                      <MapPin size={16} className="text-green-dark mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-serif-custom text-xl text-green-dark font-light italic">Bandarawela,</p>
                        <p className="font-serif-custom text-xl text-green-dark font-light italic">Sri Lanka.</p>
                      </div>
                    </div>
                    <p className="font-serif-custom text-sm italic text-green-dark opacity-60 leading-relaxed mb-8">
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
                <p className="font-serif-custom text-sm italic text-green-dark opacity-65 mt-2">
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