const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to Security Test App');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/user', (req, res) => {
  res.json({ name: req.body.name, created: true });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Running on ${PORT}`));
