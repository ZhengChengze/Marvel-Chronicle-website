import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { MARVEL_MOVIES } from './src/data/movies.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

const CATALOG_SUMMARY = MARVEL_MOVIES.map(
  (m) =>
    `${m.title} (Release #${m.releaseOrder}, ${m.releaseDate} | Chronological #${m.chronologicalOrder}, ${m.timelineYear} | Phase ${m.phase}, ${m.saga} | Heroes: ${m.featuredHeroes.join(', ')})`,
).join('\n');

const SYSTEM_INSTRUCTION = `You are a concise, deeply knowledgeable Marvel Cinematic Universe archivist and timeline analyst.
Answer user questions about chronological vs release order, continuity, character arcs, multiverse rules, post-credits connections, and custom watch plans.
Keep answers well-structured with short headings (##), concise bullet points (- ), and exact movie titles and years. Avoid fluff. Do not invent non-canonical plot leaks for unreleased films.

Reference catalog of the 39 theatrical films tracked on this site:
${CATALOG_SUMMARY}`;

app.post('/api/analyze', async (req: Request, res: Response) => {
  const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';

  if (!rawQuestion) {
    res.status(400).json({ error: 'Please enter a timeline question to analyze.' });
    return;
  }

  if (rawQuestion.length > 1000) {
    res.status(400).json({ error: 'Please keep your question under 1,000 characters.' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: 'The Timeline Analyst is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: rawQuestion,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'high',
      },
      store: false,
    });

    const thoughts: string[] = [];
    for (const step of interaction.steps ?? []) {
      if (step.type === 'thought' && Array.isArray(step.summary)) {
        const text = step.summary
          .filter((c) => c.type === 'text')
          .map((c) => c.text)
          .join('');
        if (text.trim()) {
          thoughts.push(text.trim());
        }
      }
    }

    const answer = interaction.output_text?.trim() ?? '';
    if (!answer) {
      res.status(502).json({
        error: 'The analyst returned an empty response. Please try rephrasing your question.',
      });
      return;
    }

    res.json({
      answer,
      model: 'gemini-helium',
      thoughts,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (/403|PERMISSION_DENIED|API_KEY_INVALID|400/i.test(message)) {
      res.status(502).json({
        error: 'Unable to authenticate with the analysis service. Please verify your API key in Settings > Secrets.',
      });
      return;
    }
    if (/429|RESOURCE_EXHAUSTED/i.test(message)) {
      res.status(429).json({
        error: 'Rate limit reached for the analysis service. Please wait a moment and try again.',
      });
      return;
    }
    res.status(500).json({
      error: `Timeline analysis failed: ${message}`,
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Marvel Chronicle server listening on http://localhost:${PORT}`);
  });
}

void startServer();
