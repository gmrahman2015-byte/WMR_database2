import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini Client Initialization (Server-Side Only)
  let genAI: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!genAI && process.env.GEMINI_API_KEY) {
      genAI = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return genAI;
  }

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // AI Counselor Endpoint (Gemini 3.7 Flash)
  app.post('/api/gemini/counselor', async (req, res) => {
    try {
      const { message, studentProfile, targetUniversity } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API key is not configured.',
          fallbackReply: 'Please set up your Gemini API key in Settings > Secrets to enable real-time AI Admission Advisor advice. In the meantime, you can explore universities using the filters!'
        });
      }

      const promptContext = `
You are the Senior International Admission Counselor and MOI (Medium of Instruction) Specialist for "University Matcher".
Your goal is to provide precise, realistic, friendly, and actionable admission guidance to international students.

Student Profile:
${studentProfile ? JSON.stringify(studentProfile, null, 2) : 'General Inquirer'}

Target University (if applicable):
${targetUniversity ? JSON.stringify(targetUniversity, null, 2) : 'None specified'}

User Question / Context:
"${message}"

Instructions:
1. Give direct, realistic, and country-specific advice regarding admissions, tuition fees, IELTS vs MOI acceptance rules, visa requirements, and deadlines.
2. If the user asks about MOI (Medium of Instruction) acceptance, explain clearly whether European, US, UK, Canadian, or Asian universities accept MOI letters, what specific wording is required on the MOI certificate from their home university registrar, and potential interview/waiver requirements.
3. Keep the response structured, supportive, and scannable with bullet points and bold highlights.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: promptContext,
        config: {
          systemInstruction: 'You are an expert global university admission advisor and MOI compliance specialist. Be factual, concise, and helpful.',
        },
      });

      res.json({
        reply: response.text || 'I am ready to assist with your university applications.',
      });
    } catch (err: any) {
      console.error('Error in /api/gemini/counselor:', err);
      res.status(500).json({
        error: 'Failed to generate counseling response',
        details: err?.message || String(err),
      });
    }
  });

  // AI MOI Eligibility Checker Endpoint
  app.post('/api/gemini/moi-check', async (req, res) => {
    try {
      const { countryOfOrigin, previousDegreeTitle, previousDegreeLanguage, targetCountry, targetUniversityName } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API key not configured',
          verdict: 'Conditional',
          notes: 'Standard rule: Most universities in Germany, Malaysia, Poland, and private UK/US institutions accept MOI letters if your previous degree was 100% in English.',
        });
      }

      const prompt = `
Analyze the MOI (Medium of Instruction) Letter eligibility for this applicant:
- Country of Previous Education: ${countryOfOrigin || 'International'}
- Previous Degree: ${previousDegreeTitle || 'Bachelor'}
- Medium of Previous Degree: ${previousDegreeLanguage || 'English'}
- Target Country: ${targetCountry || 'Any'}
- Target University: ${targetUniversityName || 'Any'}

Return JSON format:
{
  "eligibilityVerdict": "High Chance" | "Moderate / Conditional" | "Low / Strict IELTS Required",
  "explanation": "concise explanation of country and university regulations",
  "requiredMoiWording": "recommended sentence that must appear on the official Registrar MOI letter",
  "alternativeOptions": ["list of backup routes if MOI is refused (e.g. Duolingo, internal test, waiver interview)"],
  "countryVisaNote": "embassy visa requirements regarding English proficiency for this country"
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Error in /api/gemini/moi-check:', err);
      res.status(500).json({ error: 'Failed to verify MOI eligibility' });
    }
  });

  // Vite middleware in development, static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`University Matcher server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
