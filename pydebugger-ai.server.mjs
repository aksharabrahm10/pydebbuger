import 'dotenv/config';
import express from 'express';

const app = express();
app.use(express.json());
app.use(express.static('.'));

app.post('/api/analyze', async (req, res) => {
  try {
    const { code, error } = req.body || {};
    if (!code || !error) {
      return res.status(400).json({ content: '' });
    }
    if (!process.env.MISTRAL_API_KEY) {
      return res.status(500).json({ content: '' });
    }

    const prompt = `You are a debugging expert. Analyze this code and error message:

CODE:
${code}

ERROR MESSAGE:
${error}

Provide a detailed analysis in the following JSON format:
{
  "errorType": "Brief error category",
  "explanation": "Clear explanation of what went wrong",
  "solution": "Step-by-step solution",
  "correctedCode": "Fixed version of the code",
  "tips": ["Tip 1", "Tip 2", "Tip 3"]
}`;

    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [{ role: 'user', content: prompt }]
      })
    });


    if (!response.ok) {
      return res.status(502).json({ content: '' });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    return res.json({ content });
  } catch (err) {
    return res.status(500).json({ content: '' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`PyDebugger AI server running on http://localhost:${port}`);
});
