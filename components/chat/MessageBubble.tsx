"use client";

import { motion } from "framer-motion";
import { ReactNode, useState, useEffect } from "react";

interface MessageBubbleProps {
  role: "user" | "assistant";
  children: ReactNode;
  isLast?: boolean;
  compactMargin?: boolean;
}

export function MessageBubble({ role, children, isLast = false, compactMargin = false }: MessageBubbleProps) {
  const isUser = role === "user";
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(isUser);

  const fullText = typeof children === "string" ? children : "";

  // Parse markdown-style bold (**text**)
  const renderTextWithBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} style={{ fontWeight: 600 }}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  useEffect(() => {
    if (!isUser && isLast && fullText) {
      const words = fullText.split(' ');
      let currentIndex = 0;
      setDisplayedText("");
      
      const typingInterval = setInterval(() => {
        if (currentIndex < words.length) {
          setDisplayedText(words.slice(0, currentIndex + 1).join(' '));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          setIsTypingComplete(true);
        }
      }, 80); // 80ms per word

      return () => clearInterval(typingInterval);
    } else if (!isUser && !isLast) {
      setDisplayedText(fullText);
      setIsTypingComplete(true);
    }
  }, [isUser, isLast, fullText]);

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(5px)", y: 10 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: isLast ? 0 : 0 }}
      className={`flex w-full ${isUser ? "justify-end" : "justify-start"} ${compactMargin || isLast ? "mb-1" : "mb-4"}`}
    >
      {isUser ? (
        <div 
          className="max-w-[85%] text-white"
          style={{
            background: "#5A6CE2",
            borderRadius: "8px 2px 8px 8px",
            padding: "8px",
          }}
        >
          <p 
            className="leading-relaxed whitespace-pre-wrap"
            style={{
              fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "13px",
              fontWeight: 500, // Medium
            }}
          >
            {children}
          </p>
        </div>
      ) : (
        <div className="max-w-[95%]">
          <p 
            className="leading-relaxed whitespace-pre-wrap"
            style={{
              fontSize: "13px",
              color: "rgba(255, 255, 255, 0.7)",
              mixBlendMode: "plus-lighter",
            }}
          >
            {renderTextWithBold(displayedText)}
            {!isTypingComplete && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              >
                |
              </motion.span>
            )}
          </p>
        </div>
      )}
    </motion.div>
  );
}
