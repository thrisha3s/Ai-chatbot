// Import necessary packages
const express = require('express');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();
const port = 3000;

// Middleware to serve static files from the 'public' directory
app.use(express.static('public'));
// Middleware to parse JSON bodies
app.use(express.json());

// Initialize the Google Generative AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Define the /chat endpoint
app.post('/chat', async (req, res) => {
    try {
        const userInput = req.body.message;

        // Get the generative model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Generate content based on user input
        const result = await model.generateContent(userInput);
        const response = await result.response;
        const text = response.text();

        // Send the AI's response back to the front-end
        res.json({ reply: text });

    } catch (error) {
        console.error(error);
        res.status(500).send('Error processing your request');
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});