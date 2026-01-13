"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface ScheduleShift {
  id: string;
  dayOfWeek: string;
  dayNumber: number;
  month: string;
  startTime: string;
  endTime: string;
  duration: string;
  isNext?: boolean;
}

interface OnCallScheduleCardProps {
  shifts: ScheduleShift[];
}

export function OnCallScheduleCard({ shifts }: OnCallScheduleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const nextShift = shifts[0];
  const upcomingShifts = shifts.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(5px)", y: 10 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ 
        opacity: { duration: 0.5, ease: "easeOut" },
        filter: { duration: 0.5, ease: "easeOut" },
        y: { duration: 0.5, ease: "easeOut" }
      }}
      style={{
        background: "#393D55",
        borderRadius: 16,
        boxShadow: "0px 0px 1px rgba(0, 0, 0, 0.5), 0px 4px 8px rgba(0, 0, 0, 0.15), inset 0px 1px 1px rgba(255, 255, 255, 0.07)",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <motion.div
        animate={{ height: "auto" }}
        transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
        className="p-4"
      >
        {/* Main shift display */}
        <div className="flex items-center gap-4">
          {/* Mini calendar block */}
          <MiniCalendarBlock
            dayOfWeek={nextShift.dayOfWeek}
            dayNumber={nextShift.dayNumber}
          />
          
          {/* Shift info */}
          <div className="flex-1">
            <p className="text-white font-medium text-[14px] mb-0.5">
              Your Next Shift
            </p>
            <p className="text-[#A4A8C0] text-[12px]">
              {nextShift.month} {nextShift.dayNumber}, {nextShift.startTime} – {nextShift.endTime}
            </p>
            <p className="text-[#7A7E94] text-[11px] mt-0.5">
              {nextShift.duration}
            </p>
          </div>
          
          {/* Chevron */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <ChevronDown className="w-5 h-5 text-[#7A7E94]" />
          </motion.div>
        </div>
        
        {/* Expanded content */}
        <AnimatePresence>
          {isExpanded && upcomingShifts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-[#7A7E94] text-[11px] uppercase tracking-wide mb-3">
                  Upcoming Shifts
                </p>
                <div className="space-y-3">
                  {upcomingShifts.map((shift) => (
                    <UpcomingShiftRow key={shift.id} shift={shift} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function MiniCalendarBlock({ dayOfWeek, dayNumber }: { dayOfWeek: string; dayNumber: number }) {
  return (
    <div 
      className="flex flex-col items-center justify-center rounded-lg"
      style={{
        width: 48,
        height: 52,
        background: "#2D3142",
      }}
    >
      <span 
        className="uppercase tracking-wider"
        style={{
          fontSize: "10px",
          fontWeight: 500,
          color: "#A4A8C0",
          lineHeight: 1,
        }}
      >
        {dayOfWeek}
      </span>
      <span 
        style={{
          fontSize: "22px",
          fontWeight: 700,
          color: "#FFFFFF",
          lineHeight: 1.2,
          marginTop: 2,
        }}
      >
        {dayNumber}
      </span>
    </div>
  );
}

function UpcomingShiftRow({ shift }: { shift: ScheduleShift }) {
  return (
    <div className="flex items-center gap-3">
      {/* Small date indicator */}
      <div 
        className="flex flex-col items-center justify-center rounded"
        style={{
          width: 36,
          height: 40,
          background: "#2D3142",
        }}
      >
        <span 
          className="uppercase tracking-wider"
          style={{
            fontSize: "8px",
            fontWeight: 500,
            color: "#7A7E94",
            lineHeight: 1,
          }}
        >
          {shift.dayOfWeek}
        </span>
        <span 
          style={{
            fontSize: "16px",
            fontWeight: 600,
            color: "#E5E5E5",
            lineHeight: 1.2,
            marginTop: 1,
          }}
        >
          {shift.dayNumber}
        </span>
      </div>
      
      {/* Shift details */}
      <div className="flex-1">
        <p className="text-[#E5E5E5] text-[12px]">
          {shift.month} {shift.dayNumber}, {shift.startTime} – {shift.endTime}
        </p>
        <p className="text-[#7A7E94] text-[10px]">
          {shift.duration}
        </p>
      </div>
    </div>
  );
}

