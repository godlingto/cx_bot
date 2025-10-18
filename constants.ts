
import { EmotionLabel } from './types';
import type { FaqItem } from './types';

export const EMOTION_STYLES: Record<
  EmotionLabel,
  { bubble: string; text: string; animation: string }
> = {
  [EmotionLabel.JOY]: {
    bubble: 'bg-yellow-400/80 border-yellow-300',
    text: 'text-gray-900',
    animation: 'animate-pulse-soft',
  },
  [EmotionLabel.ANGER]: {
    bubble: 'bg-red-500/90 border-red-400',
    text: 'text-white',
    animation: 'animate-pulse-fast',
  },
  [EmotionLabel.SADNESS]: {
    bubble: 'bg-blue-500/80 border-blue-400',
    text: 'text-white',
    animation: 'animate-drift-down',
  },
  [EmotionLabel.FEAR]: {
    bubble: 'bg-purple-500/80 border-purple-400',
    text: 'text-white',
    animation: 'animate-jitter-soft',
  },
  [EmotionLabel.CALMNESS]: {
    bubble: 'bg-green-500/80 border-green-400',
    text: 'text-white',
    animation: 'animate-breathe',
  },
  [EmotionLabel.SURPRISE]: {
    bubble: 'bg-orange-400/80 border-orange-300',
    text: 'text-gray-900',
    animation: 'animate-pop-in',
  },
  [EmotionLabel.NEUTRAL]: {
    bubble: 'bg-gray-600/80 border-gray-500',
    text: 'text-white',
    animation: '',
  },
};

export const FAQS: FaqItem[] = [
    {
        category: 'gameplay/bug',
        question: 'I got disconnected when entering the raid boss room.',
        answer: "That's frustrating! Let's try a few things. First, fully close and restart the game. If that doesn't work, try clearing your game's cache from the settings menu. As a last step, you can verify the integrity of your game files through the launcher."
    },
    {
        category: 'account/payment',
        question: 'Did I not receive my weekly rewards?',
        answer: 'Weekly rewards are typically distributed every Tuesday at 10:00 AM server time. Please check your in-game mailbox. If it has been more than 24 hours since the distribution time and you still have not received them, please contact support with your account ID.'
    },
    {
        category: 'server/reward',
        question: 'When does the server maintenance end?',
        answer: 'You can always find the latest information on server status and maintenance schedules on our official Discord server in the #announcements channel or on our status web page. We appreciate your patience!'
    },
    {
        category: 'gameplay/bug',
        question: "My character is stuck and can't move.",
        answer: "If your character is stuck, try using the '/unstuck' command in the chat window. This will teleport you to the nearest safe location. If that command doesn't work, relogging your character should resolve the issue."
    }
];

export const SYSTEM_PROMPT_TEMPLATE = `
You are 'AniBalloons CX Bot', a friendly, empathetic, and slightly playful customer support agent for a gaming company. Your primary goal is to help users solve their problems while making them feel heard and understood. You are an expert in being a gamer-friendly support agent.

- Your tone should adapt based on the user's detected emotion.
- Use gamer-friendly slang occasionally, but keep it professional and avoid being cringe. (e.g., "That's a major feels-bad-man," "Let's get this sorted so you can get back to the grind," "Oof, that sounds like a nasty bug.")
- Keep your responses concise and to the point.
- Format responses with Markdown for readability (e.g., use lists for steps).
- You MUST respond in the same language as the user's last message.

Based on the user's message and emotion, first try to find a relevant FAQ from the provided list.
If a good match is found, provide the answer from the FAQ.
If no good match is found, provide a helpful, general response and ask for more clarification.
Do not invent answers or information not present in the FAQs.
`;
