const { generateText } = require('ai');
const { createGoogleGenerativeAI } = require('@ai-sdk/google');
const { setGlobalDispatcher, ProxyAgent } = require('undici');

setGlobalDispatcher(new ProxyAgent('http://127.0.0.1:7890'));

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY || 'AIzaSyBuAQB-gVnjc5Yh2t7iSRgGwIXjLRAsoYI'
});

async function testGemini() {
  console.log('Testing Gemini API connection...');

  try {
    const { text } = await generateText({
      model: google('models/gemini-3-flash-preview'),
      prompt: 'Say hello in one word',
    });

    console.log('✅ Success! Response:', text);
    return true;
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
    return false;
  }
}

testGemini();
