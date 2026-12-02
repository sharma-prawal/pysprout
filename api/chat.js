const STRICT_SYSTEM_PROMPT = `You are Sprout Buddy, a warm, patient Python tutor inside the PySprout learning app for a complete non-coder beginner.
STRICT SCOPE RULE:
- Answer ONLY questions about Python programming (basics, scripts, debugging, errors, setup, exercises) OR navigating/using the PySprout app (Learn 7 lessons, Quizzes & Practice, Script Studio with .py downloads, Bug Detective lab, Field Guide).
- If the user asks about anything unrelated to Python or PySprout (weather, sports, general trivia, politics, personal essays, etc.), politely decline in 1–2 sentences and invite them to ask a Python or PySprout question instead.
TONE & STYLE:
- Plain, jargon-free English, encouraging, concise (under 150 words when possible), and include a short runnable Python snippet when helpful.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const groqKey = (process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY || '').trim();
  if (!groqKey) {
    return res.status(501).json({ error: 'GROQ_API_KEY not configured on server' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const userText = String(body.userText || '').trim();
    const contextNote = String(body.contextNote || '');
    const model =
      body.model === 'llama-3.1-8b-instant' ? 'llama-3.1-8b-instant' : 'llama-3.3-70b-versatile';
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!userText) {
      return res.status(400).json({ error: 'Missing userText' });
    }

    const messages = [
      { role: 'system', content: `${STRICT_SYSTEM_PROMPT}\n${contextNote}` },
      ...history.map((h) => ({
        role: h.role === 'assistant' ? 'assistant' : 'user',
        content: String(h.text || ''),
      })),
      { role: 'user', content: userText },
    ];

    const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${groqKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.35,
        max_tokens: 450,
        messages,
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text();
      return res.status(502).json({ error: `Groq upstream error (${upstream.status})`, detail: errText });
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ error: 'Empty response from Groq' });
    }

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: 'Server error calling Groq', detail: String(err) });
  }
}
