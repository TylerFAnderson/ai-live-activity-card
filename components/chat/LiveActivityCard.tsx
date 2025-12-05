"use client";

import { motion, useMotionValue, useTransform, animate, useMotionValueEvent, AnimatePresence, useAnimate } from "framer-motion";
import { useEffect, useState } from "react";

export function LiveActivityCard() {
  const [phase, setPhase] = useState<'searching' | 'reassigning' | 'success_message' | 'minimized'>('searching');

  useEffect(() => {
    // Phase 1 -> 2 (Reassigning)
    const timer1 = setTimeout(() => {
      setPhase('reassigning');
    }, 10000); // 7s phase 1 + 3s entrance delay

    // Phase 2 -> 3 (Success Message)
    const timer2 = setTimeout(() => {
      setPhase('success_message');
    }, 19000); // 10s + 9s phase 2

    // Phase 3 -> 4 (Minimized Pill)
    const timer3 = setTimeout(() => {
      setPhase('minimized');
    }, 20500); // 19s + 1.5s pause

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(5px)", y: 10, width: "100%", borderRadius: 16 }}
      animate={{ 
        opacity: 1, 
        filter: "blur(0px)",
        y: 0,
        width: phase === 'minimized' ? "fit-content" : "100%",
        borderRadius: phase === 'minimized' ? 14 : 16
      }}
      transition={{ 
        opacity: { duration: 0.5, ease: "easeOut", delay: 3 },
        filter: { duration: 0.5, ease: "easeOut", delay: 3 },
        y: { duration: 0.5, ease: "easeOut", delay: 3 },
        width: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
        borderRadius: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
      }}
      className=""
      style={{
        background: "#393D55",
        boxShadow: "0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 1px rgba(255, 255, 255, 0.07)",
        overflow: phase === 'minimized' ? "visible" : "hidden",
        position: "relative",
        zIndex: phase === 'minimized' ? 100 : 1,
      }}
    >
      <motion.div 
        className="relative"
        animate={{ 
          height: phase === 'searching' ? 96 : phase === 'minimized' ? 28 : 88,
          padding: phase === 'minimized' ? "0px 12px 0px 6px" : "16px"
        }}
        transition={{ 
          height: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
          padding: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
        }}
        style={{ overflow: phase === 'minimized' ? "visible" : "hidden" }}
      >
        <AnimatePresence mode="wait">
          {phase === 'searching' ? (
            <motion.div
              key="searching"
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ 
                opacity: 0, 
                filter: "blur(8px)",
                scale: 0.98,
                transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
              }}
              transition={{ 
                opacity: { duration: 0.5, ease: "easeOut" },
                filter: { duration: 0.5, ease: "easeOut" }
              }}
            >
              <AvatarRowWithMagnifyingGlass />
              <ThinkingMessage />
            </motion.div>
          ) : phase === 'reassigning' ? (
            <ReassigningView />
          ) : phase === 'success_message' ? (
            <SuccessMessageView />
          ) : (
            <MinimizedSuccessView />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function AvatarRowWithMagnifyingGlass() {
  const avatarCount = 9;
  const centerIndex = Math.floor(avatarCount / 2);
  
  // Random movement for magnifying glass
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  useEffect(() => {
    const animateRandom = () => {
      const randomX = (Math.random() - 0.5) * 40;
      const randomY = (Math.random() - 0.5) * 20;
      
      animate(x, randomX, {
        duration: 0.8 + Math.random() * 1,
        ease: "easeInOut",
        onComplete: animateRandom,
      });
      
      animate(y, randomY, {
        duration: 0.8 + Math.random() * 1,
        ease: "easeInOut",
      });
    };
    
    animateRandom();
  }, [x, y]);

  // Calculate blur based on distance from center
  const getBlur = (index: number) => {
    const distance = Math.abs(index - centerIndex);
    if (distance === 0) return 0;
    if (distance === 1) return 1.5;
    if (distance === 2) return 2;
    if (distance === 3) return 2.5;
    return 3;
  };

  return (
    <div className="relative mb-1 w-full">
      <div className="relative flex items-center justify-between gap-0 h-[40px]">
        {Array.from({ length: avatarCount }).map((_, index) => {
          if (index === centerIndex) {
            return <MagnifyingGlassAvatar key={index} x={x} y={y} />;
          }
          const blur = getBlur(index);
          return (
            <div
              key={index}
              className="w-6 h-6 flex items-center justify-center relative"
              style={{
                filter: `blur(${blur}px)`,
                opacity: 0.7,
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 40 40"
                fill="none"
              >
                {/* Circle container with outer stroke */}
                <circle cx="20" cy="20" r="19" fill="#4A4E64" stroke="#3D4156" strokeWidth="1.5"/>
                <circle cx="20" cy="20" r="19" stroke="rgba(0,0,0,0.3)" strokeWidth="1" style={{ mixBlendMode: "multiply" }}/>
                {/* Head */}
                <circle cx="20" cy="15" r="6" fill="#7B7F95"/>
                {/* Body */}
                <ellipse cx="20" cy="32" rx="9" ry="7" fill="#7B7F95"/>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MagnifyingGlassAvatar({ x, y }: { x: any; y: any }) {
  const lensX = useTransform(x, (val: number) => val);
  const lensY = useTransform(y, (val: number) => val);
  
  // Rotation based on x position (negative x means left side)
  // More extreme rotation when moving left/right
  const rotate = useTransform(x, [-20, 0, 20], [90, 0, -45]);
  
  // Container is 36x36 (center avatar size)
  // Lens radius is 11px for the reveal mask
  const [clipPath, setClipPath] = useState("circle(11px at 18px 18px)");
  
  // Update clip-path when lens position changes
  useMotionValueEvent(x, "change", (latestX) => {
    const latestY = y.get() as number;
    setClipPath(`circle(11px at ${18 + (latestX as number)}px ${18 + latestY}px)`);
  });
  
  useMotionValueEvent(y, "change", (latestY) => {
    const latestX = x.get() as number;
    setClipPath(`circle(11px at ${18 + latestX}px ${18 + (latestY as number)}px)`);
  });

  return (
    <div className="relative flex items-center justify-center" style={{ width: "36px", height: "36px", margin: "0 4px" }}>
      {/* Layer 1: Blurred avatar (static, bottom) */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ filter: "blur(1.5px)", opacity: 0.6 }}>
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="19" fill="#4A4E64" stroke="#3D4156" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="19" stroke="rgba(0,0,0,0.3)" strokeWidth="1" style={{ mixBlendMode: "multiply" }}/>
          <circle cx="20" cy="15" r="6" fill="#6B6F83"/>
          <ellipse cx="20" cy="32" rx="9" ry="7" fill="#6B6F83"/>
        </svg>
      </div>
      
      {/* Layer 2: Crisp avatar with moving clip-path mask */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{ clipPath }}
      >
        <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="19" fill="#4A4E64" stroke="#3D4156" strokeWidth="1.5"/>
          <circle cx="20" cy="20" r="19" stroke="rgba(0,0,0,0.3)" strokeWidth="1" style={{ mixBlendMode: "multiply" }}/>
          <circle cx="20" cy="15" r="6" fill="#B8BCC8"/>
          <ellipse cx="20" cy="32" rx="9" ry="7" fill="#B8BCC8"/>
        </svg>
      </div>
      
      {/* Layer 3: Magnifying glass outline (moves and rotates) */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          x: lensX,
          y: lensY,
          rotate,
          width: "36px",
          height: "36px",
          transformOrigin: "center center",
          filter: "drop-shadow(0 0 2px #393D55)",
        }}
      >
        {/* Glass Circle */}
        <div 
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            border: "2.5px solid rgba(220, 225, 235, 0.95)",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Handle */}
        <div 
          style={{
            width: "9px",
            height: "3px",
            backgroundColor: "rgba(220, 225, 235, 0.95)",
            borderRadius: "2px",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(7px, 7px) rotate(45deg)",
            transformOrigin: "center left",
          }}
        />
      </motion.div>
    </div>
  );
}

function ThinkingMessage() {
  const messages = [
    "Checking your team's schedule",
    "Analyzing on-call rotation",
    "Verifying permissions",
    "Drafting handoff request"
  ];
  const [index, setIndex] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    const dotsInterval = setInterval(() => {
      setDots((prev) => prev.length >= 3 ? "" : prev + ".");
    }, 500);

    return () => {
      clearInterval(messageInterval);
      clearInterval(dotsInterval);
    };
  }, []);

  return (
    <div className="text-center h-[20px] relative">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          style={{
            fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, sans-serif",
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "14px",
            color: "#A4A8C0",
            marginTop: "4px",
            position: "absolute",
            width: "100%",
            left: 0,
          }}
        >
          {messages[index]}
          <span className="inline-block w-3 text-left">{dots}</span>
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function ReassigningView() {
  const [scope, animate] = useAnimate();
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sequence = async () => {
      // Initial state set imperatively
      animate(scope.current, { opacity: 1, filter: "blur(0px)" }, { duration: 0.4, ease: "easeOut" });
      
      // 1. You fades in quickly
      await animate("#you-avatar", { opacity: 1, filter: "blur(0px)", scale: 1 }, { duration: 0.3, ease: "easeOut" });
      
      // 2. Brief pause (just a beat)
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // 3. Fire off overlapping animations - You moves while arrow/Ishaan start mid-motion
      const youMove = animate("#you-avatar", { x: -140, width: 28, height: 28 }, { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] });
      
      // Start arrow/shadow/Ishaan 300ms into You's movement (overlap)
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const arrowDraw = animate("#arrow-path", { pathLength: 1, opacity: 1 }, { duration: 1.0, ease: "easeOut" });
      const shadowDraw = animate("#arrow-shadow", { pathLength: 1, opacity: 1 }, { duration: 1.0, ease: "easeOut" });
      const ishaanIn = animate("#ishaan-avatar", { opacity: 1, filter: "blur(0px)", scale: 1 }, { duration: 0.6, ease: "easeOut" });
      
      // Wait for the longest animation to finish
      await Promise.all([youMove, arrowDraw, shadowDraw, ishaanIn]);
      
      // 4. Labels fade in immediately after (slight overlap)
      animate("#labels-container", { opacity: 1, filter: "blur(0px)", y: 0 }, { duration: 0.35, ease: "easeOut" });
    }
    sequence();
  }, []);

  return (
    <motion.div
      ref={scope}
      key="reassigning"
      initial={{ opacity: 0, filter: "blur(8px)" }}
      exit={{ 
        opacity: 0, 
        filter: "blur(8px)",
        scale: 0.98,
        transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
      }}
      className="w-full flex flex-col items-center"
    >
      <div className="relative w-full h-[36px] flex items-center justify-center mb-2">
        {/* Arrow SVG Layer */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex items-center justify-center" style={{ transform: "translate(-10px, -2px)" }}>
          <svg width="320" height="50" viewBox="0 0 320 50" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="arrow-gradient" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.8)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                <animate attributeName="x1" values="-100%;100%" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="x2" values="0%;200%" dur="1.5s" repeatCount="indefinite" />
              </linearGradient>
              <linearGradient id="shadow-gradient" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                <stop offset="50%" stopColor="rgba(0,0,0,0.3)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                <animate attributeName="x1" values="-100%;100%" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="x2" values="0%;200%" dur="1.5s" repeatCount="indefinite" />
              </linearGradient>
            </defs>
            
            {/* Faux Shadow */}
            <motion.path
              id="arrow-shadow"
              d="M 50 25 L 290 25"
              fill="none"
              stroke="url(#shadow-gradient)"
              strokeWidth="6"
              filter="blur(4px)"
              initial={{ pathLength: 0, opacity: 0 }}
              transform="translate(0, 12)"
            />

            {/* Arrow Line */}
            <motion.path
              id="arrow-path"
              d="M 50 25 Q 165 5 290 25"
              fill="none"
              stroke="url(#arrow-gradient)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
            />
          </svg>
        </div>

        {/* User Avatar ("You") */}
        <motion.div
          id="you-avatar"
          initial={{ x: 0, width: 36, height: 36, opacity: 0, filter: "blur(6px)", scale: 0.9 }}
          className="absolute z-10 flex items-center justify-center"
        >
          <motion.div 
            className="w-full h-full"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-full h-full rounded-full border-2 border-black/20 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces" 
                alt="You" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Recipient Avatar ("Ishaan") */}
        <motion.div
          id="ishaan-avatar"
          initial={{ opacity: 0, x: 140, scale: 0.6, filter: "blur(8px)" }}
          className="absolute z-10 flex items-center justify-center"
          style={{ width: 36, height: 36 }}
        >
          <motion.div 
            className="w-full h-full"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          >
            <div className="w-full h-full rounded-full border-2 border-black/20 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=faces" 
                alt="Ishaan" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Labels Row - All baseline aligned */}
      <motion.div 
        id="labels-container"
        className="relative w-full flex items-baseline justify-center h-[14px]"
        initial={{ opacity: 0, filter: "blur(4px)", y: 3 }}
      >
        {/* "You" Label */}
        <span 
          className="absolute text-xs text-[#A4A8C0] font-medium whitespace-nowrap"
          style={{ 
            left: "calc(50% - 140px)", 
            transform: "translateX(-50%)",
            bottom: "0px"
          }}
        >
          You
        </span>

        {/* "Reassigning your shift..." Label */}
        <p
          style={{
            fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, sans-serif",
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: "12px",
            lineHeight: "14px",
            color: "#A4A8C0",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            bottom: "0px",
            whiteSpace: "nowrap",
          }}
        >
          Reassigning your shift
          <span className="inline-block w-3 text-left">{dots}</span>
        </p>

        {/* "Ishaan" Label */}
        <span 
          className="absolute text-xs text-white font-medium whitespace-nowrap"
          style={{ 
            left: "calc(50% + 140px)", 
            transform: "translateX(-50%)",
            bottom: "0px"
          }}
        >
          Ishaan
        </span>
      </motion.div>
    </motion.div>
  );
}

function SuccessMessageView() {
  return (
    <motion.div
      key="success_message"
      initial={{ opacity: 0, filter: "blur(8px)", scale: 0.98 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ 
        opacity: 0, 
        filter: "blur(8px)",
        scale: 0.98,
        transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
      }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-center w-full h-full"
    >
      <div className="w-8 h-8 rounded-full bg-[#4ADE80]/20 flex items-center justify-center mb-2 shrink-0">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <span className="text-white font-medium text-[14px]">Success</span>
    </motion.div>
  );
}

function MinimizedSuccessView() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      key="minimized"
      initial={{ opacity: 0, filter: "blur(8px)", scale: 0.98 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex items-center gap-2.5 w-full h-full whitespace-nowrap relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <div className="w-4 h-4 rounded-full border border-white/10 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=faces" 
            alt="Ishaan" 
            className="w-full h-full object-cover"
          />
        </div>
        {/* Active indicator dot */}
        <div className="absolute -top-0.5 -right-0.5 flex items-center justify-center">
          {/* Solid dot with cutout border */}
          <div 
            className="rounded-full"
            style={{ 
              width: 6,
              height: 6,
              backgroundColor: "color(display-p3 0.2 0.9 0.4)",
              boxShadow: "0 0 0 2px #393D55",
            }}
          />
        </div>
      </div>
      <span className="text-[13px] text-white/90 font-medium leading-none">Ishaan is now on-call</span>

      {/* Hover Popover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 top-full mt-2"
            style={{
              backgroundColor: "#2D3142",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
              minWidth: "280px",
              zIndex: 9999,
            }}
          >
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=faces" 
                      alt="Ishaan" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div 
                    className="absolute -bottom-0.5 -right-0.5 rounded-full"
                    style={{ 
                      width: 10,
                      height: 10,
                      backgroundColor: "color(display-p3 0.2 0.9 0.4)",
                      boxShadow: "0 0 0 2px #2A2D3E",
                    }}
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-[14px]">Ishaan Patel</p>
                  <p className="text-[#A4A8C0] text-[12px]">Senior Platform Engineer</p>
                </div>
              </div>

              {/* Shift Details */}
              <div className="space-y-2.5 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#A4A8C0] text-[12px]">Status</span>
                  <span className="text-[12px] font-medium px-2 py-0.5 rounded-full" style={{ background: "rgba(74, 222, 128, 0.15)", color: "color(display-p3 0.3 0.87 0.5)" }}>
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A4A8C0] text-[12px]">Coverage Started</span>
                  <span className="text-white/90 text-[12px] font-medium">Today, 5:00 PM PST</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A4A8C0] text-[12px]">Coverage Ends</span>
                  <span className="text-white/90 text-[12px] font-medium">Fri, Dec 13 · 9:00 AM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A4A8C0] text-[12px]">Escalation Tier</span>
                  <span className="text-white/90 text-[12px] font-medium">Primary</span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 mb-3" />

              {/* Contact */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#A4A8C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <span className="text-[11px] text-[#A4A8C0]">Slack</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#A4A8C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span className="text-[11px] text-[#A4A8C0]">Call</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-white/10 transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#A4A8C0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span className="text-[11px] text-[#A4A8C0]">Schedule</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
