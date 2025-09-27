// server.js - users-service
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// GET /usuarios -> devuelve usuarios.json
app.get('/usuarios', (req, res) => {
  const fp = path.join(__dirname, 'usuarios.json');
  fs.readFile(fp, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Error leyendo usuarios.json' });
    try {
      const users = JSON.parse(data);
      return res.json(users);
    } catch (e) {
      return res.status(500).json({ error: 'JSON inválido en usuarios.json' });
    }
  });
});

// health
app.get('/health', (req, res) => res.json({ status: 'users-service ok' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`users-service listening on ${PORT}`));
