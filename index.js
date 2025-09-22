require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Config
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

// Rutas básicas
app.get('/', (req, res) => {
  res.json({
    ok: true,
    service: 'hybridge-blog-api',
    message: 'API viva 🚀',
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Ejemplo público
app.get('/posts', (req, res) => {
  res.json([
    { id: 1, title: 'Hola mundo', content: 'Primer post' },
    { id: 2, title: 'Hybridge', content: 'Despliegue en Render' },
  ]);
});

// Login de ejemplo para generar token (solo demo)
app.post('/login', (req, res) => {
  const payload = { uid: 'demo-user' };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Ruta protegida de ejemplo
app.get('/private', (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;

  if (!token) return res.status(401).json({ error: 'Falta token' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ ok: true, uid: decoded.uid, msg: 'Acceso concedido' });
  } catch (e) {
    res.status(401).json({ error: 'Token inválido' });
  }
});

// Start
app.listen(PORT, () => {
  console.log(`API escuchando en puerto ${PORT}`);
});
