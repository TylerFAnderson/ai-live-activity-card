"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface ThinkingAccordionProps {
  content: string;
}

export function ThinkingAccordion({ content }: ThinkingAccordionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(5px)", y: 10 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 2 }}
      className="mt-0.5 mb-0"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1 transition-opacity hover:opacity-80"
      >
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{
            color: "rgba(255, 255, 255, 0.4)",
            mixBlendMode: "plus-lighter",
          }}
        >
          <ChevronDown className="w-3 h-3" />
        </motion.div>
        <span
          style={{
            fontSize: "12px",
            color: "rgba(255, 255, 255, 0.4)",
            mixBlendMode: "plus-lighter",
          }}
        >
          Show Reasoning
        </span>
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden mt-2"
          >
            <div className="pt-2">
              <ThinkingText content={content} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ThinkingText({ content }: { content: string }) {
  return (
    <div className="relative">
      <p className="text-xs text-[#888] leading-relaxed whitespace-pre-wrap">
        {content}
      </p>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          maskImage: "linear-gradient(to right, transparent, black, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black, transparent)",
        }}
      />
    </div>
  );
}

