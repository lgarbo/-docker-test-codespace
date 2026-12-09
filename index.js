const express = require('express');
const app = express();
const PORT = 3000;

app.get('/hi', (req, res) => {
  res.send('Hello World');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/', (req, res) => {
  res.send('API is running. Try /hi');
});