export const DEFAULT_CHAT_MODEL: string = 'gemini-2.0-flash-exp';

interface ChatModel {
  id: string;
  name: string;
  description: string;
}

export const chatModels: Array<ChatModel> = [
  {
    id: 'deepseek-r1',
    name: 'Deepseek-r1',
    description: 'Deepseek-r1',
  },
  {
    id: 'gemini-1.5-flash',
    name: 'gemini-1.5-flash',
    description: '',
  },
  {
    id: 'gemini-2.0-flash-exp',
    name: 'gemini-2.0-flash-exp',
    description: '',
  },
  {
    id: 'gpt-4o',
    name: 'gpt-4o',
    description: 'Multimodal model capable of processing and generating text, images, and audio',
  },
  {
    id: 'gpt-4o-mini',
    name: 'gpt-4o-mini',
    description: 'Smaller model for fast, lightweight tasks',
  },
  {
    id: 'dall-e-2',
    name: 'dall-e-2',
    description: 'Generates realistic and creative images from text prompts',
  },
  {
    id: 'dall-e-3',
    name: 'dall-e-3',
    description: 'More advanced and precise image generation from complex prompts',
  },
];
