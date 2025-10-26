import OpenAI from 'openai';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

if (!process.env.OPENAI_API_KEY) {
  console.error('OpenAI API key is not set in environment variables');
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const callAI = async (prompt) => {
  try {
    console.log('API Key:', process.env.OPENAI_API_KEY); // Debug log
    console.log('Prompt received:', prompt); // Debug log
    const resp = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 700,
      temperature: 0.7
    });
    console.log('Response received:', resp.choices[0]); // Debug log
    return resp.choices[0].message.content;
  } catch (err) {
    console.error('OpenAI error:', err.message || err);
    return 'AI unavailable';
  }
};
