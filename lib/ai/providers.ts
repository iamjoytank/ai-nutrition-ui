import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from 'ai';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';
import { fireworks } from '@ai-sdk/fireworks';
import { isTestEnvironment } from '../constants';
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';

export const myProvider = isTestEnvironment
  ? customProvider({
    languageModels: {
      'gpt-4o-mini': chatModel,
      'chat-model-large': chatModel,
      'deepseek-r1': reasoningModel,
      'title-model': titleModel,
      'gemini-1.5-flash': artifactModel,
    },
  })
  : customProvider({
    languageModels: {
      'gpt-4o-mini': openai('gpt-4o-mini'),
      'gpt-4o': openai('gpt-4o'),
      'gpt-4-turbo': openai('gpt-4-turbo'),
      'deepseek-r1': wrapLanguageModel({
        model: fireworks('accounts/fireworks/models/deepseek-r1'),
        middleware: extractReasoningMiddleware({ tagName: 'think' }),
      }),
      'gemini-1.5-flash': google('gemini-1.5-flash'),
      'gemini-2.0-flash-exp': google('gemini-2.0-flash-exp'),
    },
    imageModels: {
      'dall-e-2': openai.image('dall-e-2'),
      'dall-e-3': openai.image('dall-e-3'),
    },
  });
