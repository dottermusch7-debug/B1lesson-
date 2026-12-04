import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

// Dedicated v1beta client for Gemini 3.8 TTS models
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

interface TtsDialogueTurn {
  speaker: string;
  text: string;
  voiceName?: string;
  style?: string;
}

interface TtsRequestBody {
  text?: string;
  voiceName?: string;
  style?: string;
  dialogue?: TtsDialogueTurn[];
}

// Simple bounded in-memory WAV cache to avoid redundant TTS calls on replay
const audioCache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 80;

function setCachedAudio(key: string, base64: string) {
  if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) audioCache.delete(oldestKey);
  }
  audioCache.set(key, base64);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post("/api/tts", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error:
            "Studio Audio is unavailable because GEMINI_API_KEY is not configured. Switch to Browser Voice or add an API key in Settings > Secrets.",
        });
      }

      const body = (req.body || {}) as TtsRequestBody;
      const cacheKey = JSON.stringify(body);
      const cached = audioCache.get(cacheKey);
      if (cached) {
        return res.json({ audioBase64: cached, mimeType: "audio/wav", cached: true });
      }

      // Dual-speaker dialogue mode
      if (Array.isArray(body.dialogue) && body.dialogue.length > 0) {
        const distinctSpeakers = Array.from(
          new Set(body.dialogue.map((d) => d.speaker.trim()).filter(Boolean))
        );

        if (distinctSpeakers.length === 2) {
          const [speakerA, speakerB] = distinctSpeakers;
          const voiceA =
            body.dialogue.find((d) => d.speaker === speakerA)?.voiceName || "Kore";
          const voiceB =
            body.dialogue.find((d) => d.speaker === speakerB)?.voiceName || "Puck";

          const parts = body.dialogue.map((turn) => ({
            text: `${turn.speaker}: ${turn.text}`,
            speechMetadata: {
              speaker: turn.speaker,
              style:
                turn.style ||
                "Natural, articulate Austrian/German speaker at a clear, learner-friendly conversational pace",
            },
          }));

          const response = await ttsAi.models.generateContent({
            model: "gemini-3.8-flash-tts",
            contents: [{ role: "user", parts }],
            config: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                multiSpeakerVoiceConfig: {
                  speakerVoiceConfigs: [
                    {
                      speaker: speakerA,
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceA } },
                    },
                    {
                      speaker: speakerB,
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceB } },
                    },
                  ],
                },
              },
            },
          });

          const base64Audio =
            response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

          if (!base64Audio) {
            return res.status(502).json({
              error: "Studio Audio returned an empty response for this dialogue.",
            });
          }

          setCachedAudio(cacheKey, base64Audio);
          return res.json({ audioBase64: base64Audio, mimeType: "audio/wav" });
        }
      }

      // Single-speaker mode
      const text = typeof body.text === "string" ? body.text.trim() : "";
      if (!text) {
        return res.status(400).json({ error: "Text is required for audio synthesis." });
      }

      const response = await ttsAi.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text,
                speechMetadata: {
                  style:
                    body.style ||
                    "Clear, warm standard German pronunciation suitable for language learners",
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: body.voiceName || "Kore" },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        return res.status(502).json({
          error: "Studio Audio did not return audio data.",
        });
      }

      setCachedAudio(cacheKey, base64Audio);
      return res.json({ audioBase64: base64Audio, mimeType: "audio/wav" });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to synthesize speech.";
      console.error("TTS error:", message);
      return res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Haltestelle server listening on http://localhost:${PORT}`);
  });
}

startServer();
