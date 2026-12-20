const express = require('express');
const app = express();
const PORT = 3000;

// Serve index.html, style.css, and other files in this folder
app.use(express.static(__dirname));

// Example API route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});