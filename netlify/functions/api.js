const express = require('express');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const serverless = require('serverless-http');

dotenv.config();
const app = express();
const router = express.Router();
app.use(express.json());

const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({ model: "gemini-1.5-flash" });
const chat = model.startChat();

router.post('/chat', async (req, res) => {
    try {
        const result = await chat.sendMessage(req.body.message);
        res.json({ reply: (await result.response).text() });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error');
    }
});

app.use('/api/', router);
module.exports.handler = serverless(app);