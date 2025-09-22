const express = require("express");
const cors = require("cors");
require("dotenv").config();
const fetch = require("node-fetch"); // Node <18

const app = express();
app.use(cors());
app.use(express.json());

const HF_MODEL = "bigcode/starcoder-small";

// Wrap fetch in async function
app.post("/api/bug", async (req, res) => {
  try {
    const { code, error } = req.body;

    const inputText = `
You are a coding assistant. Analyze this code and error, explain the bug, and suggest a fix.

Code:
${code || ""}

Error:
${error || ""}
`;
    console.log("Sending request to Hugging Face API...");
    // ✅ Inside async function, await works
    const response = await fetch(`https://api-inference.huggingface.co/models/${HF_MODEL}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: inputText }),
    });

    const data = await response.json();
    const aiText = data[0]?.generated_text || "No explanation available.";

    res.json({
      explanation: aiText,
      fix: "Check above explanation for suggested fix",
      correctedCode: code || "",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      explanation: "AI service unavailable.",
      fix: "Please try again later.",
      correctedCode: req.body.code || "",
    });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
