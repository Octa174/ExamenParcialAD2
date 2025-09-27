// server.js - songs-service
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/canciones', (req, res) => {
  const fp = path.join(__dirname, 'canciones.json');
  fs.readFile(fp, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Error leyendo canciones.json' });
    try {
      const songs = JSON.parse(data);
      return res.json(songs);
    } catch (e) {
      return res.status(500).json({ error: 'JSON inválido en canciones.json' });
    }
  });
});

app.get('/health', (req, res) => res.json({ status: 'songs-service ok' }));

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`songs-service listening on ${PORT}`));
