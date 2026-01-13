"use client";

import { useState, useEffect } from "react";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { ThinkingAccordion } from "@/components/chat/ThinkingAccordion";
import { LiveActivityCard, LiveActivityPhase } from "@/components/chat/LiveActivityCard";
import { OnCallScheduleCard } from "@/components/chat/OnCallScheduleCard";
import { scriptedConversation, upcomingShifts } from "@/lib/chat-data";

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
  const [cardPhase, setCardPhase] = useState<LiveActivityPhase | undefined>(undefined);
  const [isManualMode, setIsManualMode] = useState(false);
  const [phase3Timer, setPhase3Timer] = useState<NodeJS.Timeout | null>(null);
  const [showScheduleCard, setShowScheduleCard] = useState(false);
  
  // Calculate typing duration: 80ms per word + 500ms buffer for settling
  const calculateTypingDuration = (text: string): number => {
    // Remove markdown formatting for accurate word count
    const cleanText = text.replace(/\*\*.*?\*\*/g, '').replace(/\{\{.*?\}\}/g, '');
    const wordCount = cleanText.split(/\s+/).filter(word => word.length > 0).length;
    return wordCount * 80 + 500; // 80ms per word + 500ms buffer
  };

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
        
        // Show schedule card after final message finishes typing
        const typingDuration = calculateTypingDuration(scriptedConversation[2].content);
        setTimeout(() => {
          setShowScheduleCard(true);
        }, typingDuration);
      }, 24000); // After minimized pill fully completes + buffer

      setIsScripted(true);
    }
  }, [messages, isScripted]);

  // Cleanup phase 3 timer on unmount
  useEffect(() => {
    return () => {
      if (phase3Timer) {
        clearTimeout(phase3Timer);
      }
    };
  }, [phase3Timer]);

  // Show schedule card when final message appears (for manual message additions)
  useEffect(() => {
    const finalMessage = messages.find(m => m.id === "ai-2");
    if (finalMessage && !showScheduleCard) {
      const typingDuration = calculateTypingDuration(finalMessage.content);
      const timer = setTimeout(() => {
        setShowScheduleCard(true);
      }, typingDuration);
      return () => clearTimeout(timer);
    }
  }, [messages, showScheduleCard]);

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
    // Clear any phase 3 timer
    if (phase3Timer) {
      clearTimeout(phase3Timer);
      setPhase3Timer(null);
    }
    
    setMessages([]);
    setShowThinking(false);
    setShowLiveActivity(false);
    setIsScripted(false);
    setCardPhase(undefined);
    setIsManualMode(false);
    setShowScheduleCard(false);
  };

  const jumpToPhase = (phase: LiveActivityPhase, autoTransition?: boolean) => {
    // Clear any existing phase 3 timer
    if (phase3Timer) {
      clearTimeout(phase3Timer);
      setPhase3Timer(null);
    }
    
    // Ensure the card is visible
    if (!showLiveActivity) {
      setMessages([scriptedConversation[0], scriptedConversation[1]]);
      setShowThinking(true);
      setShowLiveActivity(true);
      setIsScripted(true);
    }
    setIsManualMode(true);
    setCardPhase(phase);
    
    // Auto-transition from success_message to minimized and show final message
    if (autoTransition && phase === 'success_message') {
      const timer = setTimeout(() => {
        setCardPhase('minimized');
        // Show the final message after transitioning to minimized
        setMessages([scriptedConversation[0], scriptedConversation[1], scriptedConversation[2]]);
        // Show schedule card after final message finishes typing
        const typingDuration = calculateTypingDuration(scriptedConversation[2].content);
        setTimeout(() => {
          setShowScheduleCard(true);
        }, typingDuration);
      }, 1500);
      setPhase3Timer(timer);
    }
  };

  return (
    <div className="flex h-screen bg-[#1F2230] text-[#e5e5e5] font-sans">
      {/* Control Buttons */}
      <div className="fixed bottom-[5%] left-[5%] flex gap-2 z-50">
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-[#2D3142] hover:bg-[#3A3F54] text-[#e5e5e5] rounded-lg border border-[#3A3F54] transition-colors duration-200 shadow-lg"
        >
          Reset
        </button>
        <button
          onClick={() => jumpToPhase('searching')}
          className="px-3 py-2 bg-[#2D3142] hover:bg-[#3A3F54] text-[#e5e5e5] rounded-lg border border-[#3A3F54] transition-colors duration-200 shadow-lg text-sm"
        >
          Phase 1
        </button>
        <button
          onClick={() => jumpToPhase('reassigning')}
          className="px-3 py-2 bg-[#2D3142] hover:bg-[#3A3F54] text-[#e5e5e5] rounded-lg border border-[#3A3F54] transition-colors duration-200 shadow-lg text-sm"
        >
          Phase 2
        </button>
        <button
          onClick={() => jumpToPhase('success_message', true)}
          className="px-3 py-2 bg-[#2D3142] hover:bg-[#3A3F54] text-[#e5e5e5] rounded-lg border border-[#3A3F54] transition-colors duration-200 shadow-lg text-sm"
        >
          Phase 3
        </button>
      </div>
      
      <div className="flex flex-col w-[450px] mx-auto pt-20">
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
                  <LiveActivityCard 
                    externalPhase={isManualMode ? cardPhase : undefined}
                    onPhaseChange={setCardPhase}
                    autoPlay={!isManualMode}
                  />
                </div>
              )}
              
              {message.role === "assistant" && message.id === "ai-2" && showScheduleCard && (
                <div className="mt-4">
                  <OnCallScheduleCard shifts={upcomingShifts} />
                </div>
              )}
            </div>
          ))}
        </MessageList>
      </div>
    </div>
  );
}
