import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const MAX_MESSAGE_LENGTH = parseInt(process.env.MAX_MESSAGE_LENGTH) || 4000;
const MAX_HISTORY_LENGTH = parseInt(process.env.MAX_HISTORY_LENGTH) || 20;

// Rate limiting - 20 užklausų per minutę
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: 'Per daug užklausų. Bandykite vėliau.'
});

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '10mb' }));
app.use('/api/', limiter);

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Store conversation history per session (in production use proper session management)
const sessions = new Map();

// Cleanup old sessions every hour
setInterval(() => {
  const oneHourAgo = Date.now() - 60 * 60 * 1000;
  for (const [sessionId, history] of sessions.entries()) {
    if (history.lastAccess && history.lastAccess < oneHourAgo) {
      sessions.delete(sessionId);
    }
  }
}, 60 * 60 * 1000);

// Limit history length to prevent token overflow
function limitHistory(history) {
  if (history.length > MAX_HISTORY_LENGTH * 2) {
    return history.slice(-MAX_HISTORY_LENGTH * 2);
  }
  return history;
}

app.post('/api/clear', (req, res) => {
  const { sessionId = 'default' } = req.body;
  sessions.delete(sessionId);
  res.json({ ok: true });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    sessions: sessions.size 
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId = 'default' } = req.body;

    // Input validation
    if (!message?.trim()) {
      return res.status(400).json({ error: 'Žinutė negali būti tuščia' });
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({ 
        error: `Žinutė per ilga. Maksimalus ilgis: ${MAX_MESSAGE_LENGTH} simbolių` 
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: 'API raktas nenustatytas' });
    }

    let sessionData = sessions.get(sessionId);
    if (!sessionData) {
      sessionData = { history: [], lastAccess: Date.now() };
    }
    
    let history = sessionData.history;
    history = limitHistory(history);
    
    history.push({ role: 'user', content: message.trim() });

    const model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    const completion = await openai.chat.completions.create({
      model,
      messages: history,
      temperature: parseFloat(process.env.TEMPERATURE) || 0.7,
      max_tokens: parseInt(process.env.MAX_TOKENS) || undefined
    });

    const response = completion.choices[0].message.content;
    history.push({ role: 'assistant', content: response });
    
    sessionData.history = history;
    sessionData.lastAccess = Date.now();
    sessions.set(sessionId, sessionData);

    res.json({ message: response });
  } catch (error) {
    console.error('Chat error:', error);
    const status = error.status === 401 ? 401 : error.status === 429 ? 429 : 500;
    const msg = error.status === 401
      ? 'Netinkamas API raktas'
      : error.status === 429
      ? 'Per daug užklausų. Bandykite vėliau.'
      : error.message || 'Klaida';
    res.status(status).json({ error: msg });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Chatbot veikia: http://localhost:${PORT}\n`);
});
