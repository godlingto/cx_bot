
export enum EmotionLabel {
  JOY = 'joy',
  ANGER = 'anger',
  SADNESS = 'sadness',
  FEAR = 'fear',
  CALMNESS = 'calmness',
  SURPRISE = 'surprise',
  NEUTRAL = 'neutral',
}

export type Emotion = {
  label: EmotionLabel;
  confidence: number;
};

export type Message = {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  emotion?: Emotion;
};

export type FaqItem = {
    category: string;
    question: string;
    answer: string;
};
