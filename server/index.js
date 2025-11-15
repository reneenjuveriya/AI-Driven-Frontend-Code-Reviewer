import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { spawn } from "child_process";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/review", async (req, res) => {
  const { code } = req.body;

  const ollama = spawn("ollama", ["run", "qwen2.5-coder"], {
    stdio: ["pipe", "pipe", "inherit"]
  });

  const prompt = `
You are a senior frontend engineer.
Review the following React code.
Return a JSON with:
- performance issues
- accessibility issues
- UX improvements
- security issues
- improved code (refactoredCode)

Only return valid JSON.

Code:
${code}
`;

  ollama.stdin.write(prompt);
  ollama.stdin.end();

  let output = "";

  ollama.stdout.on("data", (data) => {
    output += data.toString();
  });

  ollama.stdout.on("end", () => {
    try {
      res.json(JSON.parse(output));
    } catch (err) {
      res.json({ error: "Model returned invalid JSON", raw: output });
    }
  });
});

app.listen(8000, () => console.log("Server running on 8000"));