const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

/* ✅ OFFICIAL JUDGE0 PUBLIC CLOUD */
const JUDGE0_URL =
  "https://ce.judge0.com/submissions?base64_encoded=false&wait=true";

/* Language IDs */
const languageMap = {
  python: 71,
  javascript: 63,
  java: 62,
  cpp: 54,
  c: 50,
};


app.post("/run", async (req, res) => {
    const { language, code, input } = req.body;

    if (!languageMap[language]) {
    return res.json({ output: "❌ Unsupported language selected" });
    }


    try {
    const response = await axios.post(JUDGE0_URL, {
      source_code: code,
      stdin: input || "",
      language_id: languageMap[language],
    });

    const result = response.data;

    if (result.compile_output)
      return res.json({ output: result.compile_output });

    if (result.stderr)
      return res.json({ output: result.stderr });

    res.json({ output: result.stdout || "" });
  } catch (error) {
    console.error("Judge0 error:", error.message);
    res.json({ output: "❌ Compiler server unreachable" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Compiler backend running on http://localhost:${PORT}`);
});
