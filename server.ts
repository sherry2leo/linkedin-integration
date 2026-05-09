import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, "jobs_database.json");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Data persistence helpers
  const readData = async () => {
    try {
      const data = await fs.readFile(DATA_FILE, "utf-8");
      return JSON.parse(data);
    } catch {
      return { jobs: [], companies: [] };
    }
  };

  const writeData = async (data: any) => {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
  };

  // API Routes
  app.get("/api/jobs", async (req, res) => {
    const data = await readData();
    res.json(data.jobs);
  });

  app.post("/api/jobs", async (req, res) => {
    const data = await readData();
    const newJob = { ...req.body, id: Date.now().toString() };
    data.jobs.push(newJob);
    await writeData(data);
    res.json(newJob);
  });

  app.delete("/api/jobs/:id", async (req, res) => {
    const data = await readData();
    data.jobs = data.jobs.filter((j: any) => j.id !== req.params.id);
    await writeData(data);
    res.json({ success: true });
  });

  app.get("/api/companies", async (req, res) => {
    const data = await readData();
    res.json(data.companies || []);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
