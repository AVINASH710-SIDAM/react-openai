import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


app.post("/chat", async (req, res) => {

    try {

        const { message } = req.body;


        const interaction = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input: message,
        });


        res.json({
            reply: interaction.output_text
        });


    } catch(error) {

        console.log(error);

        res.status(500).json({
            reply: "AI error occurred"
        });

    }

});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});


// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import OpenAI from "openai";
 
// dotenv.config();
 
// const app = express();
 
// app.use(cors());
// app.use(express.json());
 
// // Initialize OpenAI-compatible client
// const client = new OpenAI({
//   apiKey: process.env.GEN_ENGINE_API_KEY,
//   baseURL: "https://openai.generative.engine.capgemini.com/v1",
// });
 
// // Health Check
// app.get("/", (req, res) => {
//   res.json({
//     message: "Claude Sonnet API is running..."
//   });
// });
 
// // Chat Endpoint
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;
 
//     if (!message) {
//       return res.status(400).json({
//         error: "Message is required."
//       });
//     }
 
//     const response = await client.chat.completions.create({
//       model: "us.anthropic.claude-sonnet-4-5-20250929-v1:0",
//       messages: [
//         {
//           role: "system",
//           content: "You are a helpful AI assistant."
//         },
//         {
//           role: "user",
//           content: message
//         }
//       ],
//       temperature: 0,
//       max_tokens: 1000
//     });
 
//     res.status(200).json({
//       reply: response.choices[0].message.content
//     });
 
//   } catch (error) {
//     console.error("Claude API Error:", error);
 
//     res.status(500).json({
//       reply: "AI error occurred.",
//       error: error.message
//     });
//   }
// });
 
// // Start Server
// const PORT = process.env.PORT || 5000;
 
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });