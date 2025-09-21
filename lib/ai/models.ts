export const DEFAULT_CHAT_MODEL: string = 'chat-model-openai';

export interface ChatModel {
  id: string;
  name: string;
  description: string;
}

export const chatModels: Array<ChatModel> = [
  {
    id: 'chat-model-openai',
    name: 'GPT-5',
    description: 'OpenAI’s multimodal model with advanced reasoning, and strong performance on long-context tasks.',
  },
  {
    id: 'chat-model-anthropic',
    name: 'Claude Opus 4',
    description: 'Anthropic’s most powerful model, optimized for complex reasoning, and high accuracy across long chains of thought.',
  },
  {
    id: 'chat-model-google',
    name: 'Gemini 2.5 Pro',
    description: 'Google’s newest Gemini model — fast, sharp, and built for serious multitasking. Great at reasoning, and juggling long contexts without breaking a sweat.',
  },
];
