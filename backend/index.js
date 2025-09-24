import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4o", depending on your access
      messages: [{ role: "user", content: `Write code for: ${prompt}` }],
      max_tokens: 300,
    });

    const aiCode = response.choices[0].message.content;

    res.json({ code: aiCode });
  } catch (error) {
    console.error("Error in /generate:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
