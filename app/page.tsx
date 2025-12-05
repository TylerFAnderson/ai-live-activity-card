"use client";

import { useState, useEffect } from "react";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { ThinkingAccordion } from "@/components/chat/ThinkingAccordion";
import { LiveActivityCard } from "@/components/chat/LiveActivityCard";
import { scriptedConversation } from "@/lib/chat-data";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [showThinking, setShowThinking] = useState(false);
  const [showLiveActivity, setShowLiveActivity] = useState(false);
  const [isScripted, setIsScripted] = useState(false);

  // Auto-play scripted conversation
  useEffect(() => {
    if (!isScripted && messages.length === 0) {
      // Show user message
      setTimeout(() => {
        setMessages([scriptedConversation[0]]);
      }, 500);

      // Show AI response + Reasoning + Live Activity (All at once)
      setTimeout(() => {
        setMessages([scriptedConversation[0], scriptedConversation[1]]);
        setShowThinking(true);
        setShowLiveActivity(true);
      }, 2000);

      // Show final summary message after pill animation completes
      setTimeout(() => {
        setMessages([scriptedConversation[0], scriptedConversation[1], scriptedConversation[2]]);
      }, 24000); // After minimized pill fully completes + buffer

      setIsScripted(true);
    }
  }, [messages, isScripted]);

  const handleSubmit = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: inputValue,
    };

    setMessages([...messages, newMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: "I'm processing your request...",
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const thinkingContent = `1. Analyzing current on-call schedule
2. Identifying next person in rotation
3. Checking availability and permissions
4. Preparing shift handoff notification
5. Executing delegation`;

  const handleReset = () => {
    setMessages([]);
    setShowThinking(false);
    setShowLiveActivity(false);
    setIsScripted(false);
  };

  return (
    <div className="flex h-screen bg-[#1F2230] text-[#e5e5e5] font-sans">
      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="fixed bottom-[5%] left-[5%] px-4 py-2 bg-[#2D3142] hover:bg-[#3A3F54] text-[#e5e5e5] rounded-lg border border-[#3A3F54] transition-colors duration-200 shadow-lg z-50"
      >
        Reset Animation
      </button>
      
      <div className="flex flex-col w-[400px] mx-auto pt-20">
        {/* Messages */}
        <MessageList>
          {messages.map((message, index) => (
            <div key={message.id} style={message.id === "ai-2" ? { marginTop: "12px" } : undefined}>
              <MessageBubble 
                role={message.role} 
                isLast={index === messages.length - 1}
                compactMargin={message.id === "ai-1"}
              >
                {message.content}
              </MessageBubble>
              
              {message.role === "assistant" && message.id === "ai-1" && showThinking && (
                <ThinkingAccordion content={thinkingContent} />
              )}
              
              {message.role === "assistant" && message.id === "ai-1" && showLiveActivity && (
                <div className="mt-2">
                  <LiveActivityCard />
                </div>
              )}
            </div>
          ))}
        </MessageList>
      </div>
    </div>
  );
}
