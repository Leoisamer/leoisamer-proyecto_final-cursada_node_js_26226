

import authMiddleware from './src/middlewares/auth.middleware.js';
import authRoutes from './src/routes/auth.routes.js';
import errorHandler from './src/middlewares/error.middleware.js';
import productsRoutes from './src/routes/products.routes.js';
import express from 'express';
import cors from 'cors';
import 'dotenv/config';


const app = express();

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API de productos funcionando correctamente'
    });
});

app.use('/api/products', authMiddleware, productsRoutes);

app.use('/auth', authRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    });
});

app.use(errorHandler);


const PORT = process.env.PORT || 3000;

if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
  });
}

export default app;