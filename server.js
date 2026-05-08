const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ status: 'chatbot798 backend çalışıyor' });
});

app.post('/chat', async (req, res) => {
  const { apiKey, history } = req.body;
  if (!apiKey) return res.status(400).json({ error: 'API anahtarı eksik' });
  if (!history || !history.length) return res.status(400).json({ error: 'Mesaj eksik' });

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: history })
      }
    );
    const data = await response.json();
    if (data.error) return res.status(400).json({ error: data.error.message });
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) return res.status(500).json({ error: 'Gemini yanıt vermedi' });
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: 'Sunucu hatası: ' + err.message });
  }
});

app.listen(PORT, () => console.log(`chatbot798 backend port ${PORT} üzerinde çalışıyor`));
