import type { ScheduleShift } from "@/components/chat/OnCallScheduleCard";

export const thinkingMessages = [
  "Checking your team's schedule",
  "Finding the next person in rotation",
  "Verifying shift availability",
  "Processing the handoff",
];

export const upcomingShifts: ScheduleShift[] = [
  {
    id: "shift-1",
    dayOfWeek: "Tue",
    dayNumber: 17,
    month: "Dec",
    startTime: "9:00 AM",
    endTime: "Dec 18, 9:00 AM",
    duration: "24 hour shift",
    isNext: true,
  },
  {
    id: "shift-2",
    dayOfWeek: "Fri",
    dayNumber: 27,
    month: "Dec",
    startTime: "9:00 AM",
    endTime: "Dec 28, 9:00 AM",
    duration: "24 hour shift",
  },
  {
    id: "shift-3",
    dayOfWeek: "Mon",
    dayNumber: 6,
    month: "Jan",
    startTime: "9:00 AM",
    endTime: "Jan 7, 9:00 AM",
    duration: "24 hour shift",
  },
];

export const scriptedConversation = [
  {
    id: "user-1",
    role: "user" as const,
    content: "Hey Bits, I have a lot on my plate right now, delegate my Datadog On-Call shift to the next person.",
  },
  {
    id: "ai-1",
    role: "assistant" as const,
    content: "Got it — I'll hand off your current **Platform On-Call** shift to the next person in the rotation. Your shift ends **today at 5:00 PM PST**.",
  },
  {
    id: "ai-2",
    role: "assistant" as const,
    content: "Successfully reassigned to **Ishaan Patel**. His coverage begins immediately and runs through **Friday, Dec 13 at 9:00 AM PST**. You're now off the primary rotation, and I've updated the team calendar and **Datadog On-Call** schedule. Ishaan has been notified via {{#plat-oncall}} and email.",
  },
];

