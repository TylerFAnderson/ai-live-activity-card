"use client";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export function ChatInput({ value, onChange, onSubmit, disabled }: ChatInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !disabled) {
      onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="px-6 py-4 border-t border-[#2a2a2a]">
      <div
        className="flex items-center gap-3 rounded-xl px-4 py-3 bg-[#1a1a1a]"
        style={{
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* Left icons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-7 h-7 flex items-center justify-center text-[#888] hover:text-[#e5e5e5] transition-colors text-base font-medium"
          >
            @
          </button>
          <button
            type="button"
            className="w-7 h-7 flex items-center justify-center text-[#888] hover:text-[#e5e5e5] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
          </button>
          <button
            type="button"
            className="w-7 h-7 flex items-center justify-center text-[#888] hover:text-[#e5e5e5] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="12" r="6"></circle>
              <circle cx="12" cy="12" r="2"></circle>
            </svg>
          </button>
        </div>

        {/* Input field */}
        <div className="flex-1 relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            disabled={disabled}
            placeholder="Ask, plan or navigate anywhere"
            rows={1}
            className="w-full resize-none bg-transparent text-sm text-[#e5e5e5] placeholder:text-[#666] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              maxHeight: "200px",
            }}
          />
        </div>

        {/* Right side - dropdown and microphone */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 px-2 py-1 text-sm text-[#888] hover:text-[#e5e5e5] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#ff6b35]">
              <circle cx="12" cy="12" r="4" fill="currentColor"/>
              <path d="M12 2V4M12 20V22M22 12H20M4 12H2M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 19.07L17.66 17.66M6.34 6.34L4.93 4.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="text-xs">claude-4.5-sonnet</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#888]">
              <path d="M7 10L12 15L17 10H7Z" fill="currentColor"/>
            </svg>
          </button>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center bg-[#a855f7] hover:bg-[#9333ea] rounded-full transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M12 2C10.34 2 9 3.34 9 5V11C9 12.66 10.34 14 12 14C13.66 14 15 12.66 15 11V5C15 3.34 13.66 2 12 2ZM19 11C19 15.42 15.42 19 11 19V21H13C13.55 21 14 21.45 14 22C14 22.55 13.55 23 13 23H11C10.45 23 10 22.55 10 22V21C5.58 21 2 17.42 2 13C2 12.45 2.45 12 3 12C3.55 12 4 12.45 4 13C4 16.31 6.69 19 10 19C13.31 19 16 16.31 16 13C16 12.45 16.45 12 17 12C17.55 12 18 12.45 18 13H19V11Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
    </form>
  );
}

