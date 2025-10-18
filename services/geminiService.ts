
import { GoogleGenAI, Type } from '@google/genai';
// Fix: Import EmotionLabel as a value to use its members.
import { EmotionLabel, type Emotion, type FaqItem, type Message } from '../types';
import { SYSTEM_PROMPT_TEMPLATE } from '../constants';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error('API_KEY environment variable not set');
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

// Fix: Use Object.values(EmotionLabel) to correctly populate the array from the enum.
const emotionLabels: EmotionLabel[] = Object.values(EmotionLabel);

export const detectEmotion = async (text: string): Promise<Emotion> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the emotion of the following text and return a JSON object with 'label' and 'confidence'. The text is: "${text}"`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            label: {
              type: Type.STRING,
              enum: emotionLabels,
              description: 'The dominant emotion from the provided list.',
            },
            confidence: {
              type: Type.NUMBER,
              description: 'A confidence score between 0.0 and 1.0.',
            },
          },
          required: ['label', 'confidence'],
        },
      },
    });

    const jsonString = response.text;
    const result = JSON.parse(jsonString);
    return {
      label: result.label as EmotionLabel,
      confidence: result.confidence,
    };
  } catch (error) {
    console.error('Error detecting emotion:', error);
    // Fallback to neutral on error
    // Fix: Use the EmotionLabel enum member for type safety.
    return { label: EmotionLabel.NEUTRAL, confidence: 1.0 };
  }
};

const getToneInstructions = (emotion: Emotion): string => {
    // Fix: Use EmotionLabel enum members in the switch statement for type safety.
    switch (emotion.label) {
        case EmotionLabel.ANGER:
            return 'The user is angry and frustrated. Adopt a tone of high empathy and warmth. Be apologetic and reassuring. Do NOT use humor.';
        case EmotionLabel.SADNESS:
            return 'The user is sad or disappointed. Use a warm, empathetic, and comforting tone. Show that you understand their feelings.';
        case EmotionLabel.FEAR:
            return 'The user is anxious or worried. Be calm, clear, and reassuring. Provide concrete steps to help them feel in control.';
        case EmotionLabel.JOY:
            return 'The user is happy and excited. Share their enthusiasm! Use a positive and friendly tone. A little light humor is appropriate.';
        case EmotionLabel.SURPRISE:
            return 'The user is surprised. Be informative and clear. Match their energy level appropriately.';
        case EmotionLabel.CALMNESS:
        case EmotionLabel.NEUTRAL:
        default:
            return 'The user is neutral or calm. Be helpful, clear, and efficient. A friendly and professional tone is best.';
    }
};

export const getBotResponse = async (
  userMessage: string,
  emotion: Emotion,
  history: Message[],
  faqs: FaqItem[]
): Promise<string> => {
  try {
    const toneInstructions = getToneInstructions(emotion);
    const historyText = history
      .map((msg) => `${msg.sender}: ${msg.text}`)
      .join('\n');
    
    const faqText = faqs.map(faq => `- ${faq.question}\n  Answer: ${faq.answer}`).join('\n');

    const prompt = `
${SYSTEM_PROMPT_TEMPLATE}

---
TONE GUIDANCE:
${toneInstructions}
---
FAQ KNOWLEDGE BASE:
${faqText}
---
CONVERSATION HISTORY:
${historyText}
---

Your task: Respond to the last user message: "${userMessage}".
First, check if any FAQ perfectly matches the user's issue. If so, provide the answer clearly.
If not, respond empathetically based on the TONE GUIDANCE and ask for more details to help them better.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error('Error getting bot response:', error);
    return "I'm sorry, I'm having a little trouble right now. Could you please try rephrasing your question?";
  }
};
