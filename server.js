// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse form submissions (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Basic sanity check route
app.get("/", (req, res) => {
  res.send("Ingest portal backend is running.");
});

// Serve the ingest form (ingest.html must be in the same folder as server.js)
app.get("/ingest", (req, res) => {
  res.sendFile(path.join(__dirname, "ingest.html"));
});

// Handle form submissions
app.post("/ingest", (req, res) => {
  const {
    title,
    screener,
    email,
    rights
  } = req.body;

  // Minimal validation
  if (!title || !screener || !email || rights !== "on") {
    return res
      .status(400)
      .send("Missing required fields or rights not confirmed.");
  }

  console.log("New submission:", {
    title,
    screener,
    email,
    rightsConfirmed: rights === "on"
  });

  res.send("Thank you. Your film has been submitted for review.");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
