"use client";

import { ReactNode, useEffect, useRef } from "react";

interface MessageListProps {
  children: ReactNode;
}

export function MessageList({ children }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [children]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin"
    >
      {children}
    </div>
  );
}

