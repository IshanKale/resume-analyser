import Groq from "groq-sdk";
import multer from "multer";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { PdfReader } = require("pdfreader");

dotenv.config();

const app = express();
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
const upload = multer();

app.use(express.json());
app.use(cors());

function extractTextFromPDF(buffer) {
  return new Promise((resolve, reject) => {
    const rows = {};
    new PdfReader().parseBuffer(buffer, (err, item) => {
      if (err) return reject(err);``
      if (!item) return resolve(Object.values(rows).join("\n"));
      if (item.text) {
        rows[item.y] = (rows[item.y] || "") + item.text + " ";
      }
    });
  });
}

app.post("/api/analyze-resume", upload.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file received. Check field name is 'resume'." });
  }

  try {
    const jobDescription = req.body.jobDescription || "Not provided";
    const resumeText = await extractTextFromPDF(req.file.buffer);

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ message: "Could not extract text from PDF." });
    }

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are an expert resume analyzer and career coach. Always respond with valid JSON only — no markdown, no backticks, no extra text.",
        },
        {
          role: "user",
          content: `Analyze this resume against the following job description.

Job Description:
${jobDescription}

Resume:
${resumeText}

Return a JSON object with exactly this structure:
{
  "overall_summary": "2-3 sentence summary of the candidate",
  "seniority_level": "junior" or "mid" or "senior" or "lead",
  "key_skills": ["skill1", "skill2", "skill3"],
  "missing_skills": ["skill1", "skill2"],
  "strengths": ["strength1", "strength2", "strength3"],
  "weaknesses": ["weakness1", "weakness2"],
  "ats_score": 75,
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"]
}`,
        },
      ],
    });

    const data = JSON.parse(response.choices[0].message.content);
    console.log(response)
    res.json({ data });
  } catch (error) {
    console.error("AI analysis error:", error);
    res.status(500).json({ message: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});