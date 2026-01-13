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

  // Parse markdown-style bold (**text**) and channel tags ({{#channel}})
  const renderTextWithFormatting = (text: string) => {
    // Split by both bold and channel patterns
    const parts = text.split(/(\*\*.*?\*\*|\{\{#.*?\}\})/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} style={{ fontWeight: 600, color: '#FFFFFF' }}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("{{#") && part.endsWith("}}")) {
        const channelName = part.slice(2, -2); // Keep the # symbol
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              padding: "0px 3px",
              background: "rgba(255, 255, 255, 0.1)",
              backgroundBlendMode: "plus-lighter",
              border: "1px solid rgba(255, 255, 255, 0.03)",
              boxShadow: "0px 0px 1px #000000",
              borderRadius: "3px",
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: "13px",
              verticalAlign: "baseline",
            }}
          >
            {channelName}
          </span>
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
      initial={{ opacity: 0, filter: isUser ? "blur(5px)" : "blur(5px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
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
            {renderTextWithFormatting(displayedText)}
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
