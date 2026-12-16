const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Helper: read an HTML file with fs and send it
function serveFile(res, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('<h1>500 - Server Error</h1>');
      return;
    }
    res.status(200).type('html').send(data);
  });
}

app.get('/', (req, res) => serveFile(res, 'index.html'));
app.get('/about', (req, res) => serveFile(res, 'about.html'));
app.get('/contact', (req, res) => serveFile(res, 'contact.html'));

// 404 for any other route
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});