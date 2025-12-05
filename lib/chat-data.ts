export const thinkingMessages = [
  "Checking your team's schedule",
  "Finding the next person in rotation",
  "Verifying shift availability",
  "Processing the handoff",
];

export const scriptedConversation = [
  {
    id: "user-1",
    role: "user" as const,
    content: "Hey Bits, I have a lot on my plate right now, delegate my shift to the next person on-call.",
  },
  {
    id: "ai-1",
    role: "assistant" as const,
    content: "Got it — I'll hand off your current **Platform On-Call** shift to the next person in the rotation. Your shift ends **today at 5:00 PM PST**.",
  },
  {
    id: "ai-2",
    role: "assistant" as const,
    content: "Successfully reassigned to **Ishaan Patel**. His coverage begins immediately and runs through **Friday, Dec 13 at 9:00 AM PST**. You're now off the primary rotation, and I've updated the team calendar and PagerDuty schedule. Ishaan has been notified via Slack and email.",
  },
];

