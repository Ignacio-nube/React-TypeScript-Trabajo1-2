import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import testimoniosRoutes from './rutas/testimonios';
import { verificarConexion } from './db';

dotenv.config();

const app = express();
const PUERTO = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/testimonios', testimoniosRoutes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Testimonios funcionando' });
});

app.listen(PUERTO, async () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
  await verificarConexion();
});
