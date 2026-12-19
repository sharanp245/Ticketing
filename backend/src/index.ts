import express from 'express';

const app = express();
const PORT = 3000;

// Lets the server read JSON sent by the frontend (needed for sign-up, login, etc.)
app.use(express.json());

// A simple route to check the server is alive
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
