import OpenAI from 'openai';
import readline from 'readline';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Create readline interface for terminal input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Conversation history
const conversationHistory = [];

// Function to get user input
function getUserInput(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

// Function to send message to OpenAI
async function sendMessage(userMessage) {
  try {
    // Add user message to history
    conversationHistory.push({
      role: 'user',
      content: userMessage
    });

    // Create chat completion
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: conversationHistory,
      temperature: 0.7
    });

    // Get assistant's response
    const assistantMessage = completion.choices[0].message.content;
    
    // Add assistant message to history
    conversationHistory.push({
      role: 'assistant',
      content: assistantMessage
    });

    return assistantMessage;
  } catch (error) {
    console.error('Klaida:', error.message);
    if (error.status === 401) {
      console.error('Netinkamas API raktas. Patikrinkite .env failą.');
    } else if (error.status === 429) {
      console.error('Per daug užklausų. Bandykite vėliau.');
    }
    return null;
  }
}

// Main chat loop
async function startChat() {
  console.log('=== OpenAI Chatbot ===');
  console.log('Įveskite "exit" arba "quit" kad išeitumėte\n');

  // Check if API key is set
  if (!process.env.OPENAI_API_KEY) {
    console.error('KLAIDA: OPENAI_API_KEY nerastas!');
    console.error('Sukurkite .env failą su OPENAI_API_KEY=your_api_key');
    rl.close();
    return;
  }

  while (true) {
    const userInput = await getUserInput('Jūs: ');

    // Check for exit commands
    if (userInput.toLowerCase() === 'exit' || userInput.toLowerCase() === 'quit') {
      console.log('\nIki!');
      rl.close();
      break;
    }

    // Skip empty messages
    if (!userInput.trim()) {
      continue;
    }

    console.log('\nBandoma...\n');
    const response = await sendMessage(userInput);

    if (response) {
      console.log(`Botas: ${response}\n`);
    }
  }
}

// Start the chatbot
startChat().catch(console.error);
