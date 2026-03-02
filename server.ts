import express from "express";
import { createServer as createViteServer } from "vite";
import textToSpeech from "@google-cloud/text-to-speech";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  let ttsClient: textToSpeech.TextToSpeechClient | null = null;

  function getTtsClient() {
    if (!ttsClient) {
      if (!process.env.GOOGLE_CLOUD_API_KEY) {
        throw new Error("GOOGLE_CLOUD_API_KEY is missing. The default AI Studio project does not have the Text-to-Speech API enabled. Please provide your own Google Cloud API key in the environment variables.");
      }
      ttsClient = new textToSpeech.TextToSpeechClient({
        apiKey: process.env.GOOGLE_CLOUD_API_KEY
      });
    }
    return ttsClient;
  }

  app.post("/api/speak", async (req, res) => {
    try {
      const { text, gender } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const client = getTtsClient();

      const request = {
        input: { text },
        voice: {
          languageCode: "en-GB",
          name: gender === "Male" ? "en-GB-Neural2-D" : "en-GB-Neural2-F",
        },
        audioConfig: {
          audioEncoding: "MP3" as const,
          speakingRate: 0.95,
          pitch: 0,
          volumeGainDb: 0,
        },
      };

      const [response] = await client.synthesizeSpeech(request);
      
      if (!response.audioContent) {
        throw new Error("No audio content returned");
      }

      // Convert Uint8Array to base64
      const base64Audio = Buffer.from(response.audioContent).toString("base64");
      
      res.json({ audio: base64Audio });
    } catch (error: any) {
      console.error("TTS Error:", error);
      res.status(500).json({ error: error.message || "Failed to synthesize speech" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
