
require('dotenv').config();
const { OpenAI } = require('openai');
import axios from "axios";

interface messages {
  role: string;
  content: string;
}

class Chatbot {

    async replyChatBot(messages: string): Promise<object>{
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        try {
          const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: messages
          });

          return { completion };
        } catch (error: unknown) {
          if(typeof error == 'string'){
            throw new Error(error);
          }else{
            throw error;
          }
        }
    }

    async gemmaChatbot(messages: messages[]): Promise<object>{  
          const fullPrompt = messages.map(m => `${m.role === 'user' ? 'ผู้ใช้' : m.role === 'assistant' ? 'แชทบอท' : 'ระบบ'}: ${m.content}`).join('\n') + '\nแชทบอท:';
        try {
          const response = await axios.post('http://localhost:11434/api/generate', {
            model: 'gemma3',
            prompt: fullPrompt,
            stream: false,
          });

          return { response };
        } catch (error: unknown) {
          if(typeof error == 'string'){
            throw new Error(error);
          }else{
            throw error;
          }
        }
    }
}

export default Chatbot;
