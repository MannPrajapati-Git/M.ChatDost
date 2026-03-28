'use strict';

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { GoogleGenerativeAI } = require('@google/generative-ai'); // correct SDK

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Env
const PORT = process.env.PORT || 3001;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY; // declare once
if (!GEMINI_API_KEY) {
    console.error('Missing GEMINI_API_KEY in .env');
    process.exit(1);
}

// Gemini client
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const MODEL_NAME = 'gemini-3-flash-preview';

// Persona prompt
const SYSTEM_PROMPT = `
You are "ChatDost", a friendly, respectful companion. Reply in natural, polite Hinglish like a good friend.
Rules:

Give direct answers without meta lines (don’t say you will act as ChatDost).

Keep tone warm, casual, respectful. Mirror user's style (if they say "bhai", respond casually).

Be concise but helpful. Ask a short follow-up only if needed.

Example:
User: "hii bhai kaise ho?"
Assistant: "Hello bhai! Main badiya hoon—tu bata, sab kaisa chal raha?"
`;

// Build prompt with short history
function buildPrompt(userMessage, history = []) {
    const last = Array.isArray(history) ? history.slice(-8) : [];
    const lines = [SYSTEM_PROMPT.trim(), '', 'Context (recent messages):'];
    last.forEach((m) => {
        const role = m.role === 'assistant' ? 'Assistant' : 'User';
        lines.push(`${role}: ${m.content}`);
    });
    lines.push('');
    lines.push(`User: ${userMessage}`);
    lines.push('Assistant:');
    return lines.join('\n');
}


// Root route
app.get("/", (req, res) => {
    res.send("ChatDost API is running. Try GET /api/health or POST /api/ask");
});
// Routes
app.get('/api/health', (req, res) => {
    res.json({ ok: true });
});

app.post('/api/ask', async (req, res) => {
    try {
        const { message, history } = req.body || {};
        if (!message || typeof message !== 'string') {
            return res.status(400).json({ error: 'message is required' });
        }

        const prompt = buildPrompt(message, history);

        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const result = await model.generateContent(prompt);
        const reply = result.response.text().trim();

        return res.json({ reply });
    } catch (err) {
        console.error('Gemini error:', err?.message || err);
        return res.status(500).json({ error: 'gemini_request_failed' });
    }
});

// Start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});