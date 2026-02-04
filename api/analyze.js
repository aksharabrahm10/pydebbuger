export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ content: '' });
    return;
  }

  try {
    const { code, error } = req.body || {};
    if (!code || !error) {
      res.status(400).json({ content: '' });
      return;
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
        'Authorization': `Bearer ${process.env.MISTRAL_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      res.status(502).json({ content: '' });
      return;
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    res.status(200).json({ content });
  } catch (err) {
    res.status(500).json({ content: '' });
  }
}
