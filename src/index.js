import router from './routes/products.routes.js';
import authRouter from './routes/auth.routes.js';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de Middlewares 
app.use(bodyParser.json());
app.use('/api/products', router);
app.use('/auth', authRouter);
app.use(cors());

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('Servidor de TechLab funcionando 🚀');
});

// Manejo de rutas no encontradas (404) - Esto se coloca al final, después de todas las rutas definidas, para atrapar cualquier solicitud que no coincida con las rutas anteriores.
app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});