import {customProvider,} from 'ai';
import {openai} from '@ai-sdk/openai';
import {anthropic} from "@ai-sdk/anthropic";
import {google} from "@ai-sdk/google";

export const myProvider = customProvider({
  languageModels: {
    'chat-model-openai': openai('gpt-5'),
    'chat-model-anthropic': anthropic('claude-opus-4-20250514'),
    'chat-model-google': google('gemini-2.5-pro'),
    'title-model': openai('gpt-5-nano'),
    'artifact-model': openai('gpt-5-nano'),
  },
});
