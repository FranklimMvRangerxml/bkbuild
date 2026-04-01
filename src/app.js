import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { Routermpresas } from './routes/Routes.empresas.js'
import cors from 'cors';
// Configuración para __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuración de la aplicación
const app = express();
const server = createServer(app);
const io = new Server(server);
// Configurar CORS
const corsOptions = {
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

app.use(cors(corsOptions));
// Middlewares
app.use(express.json()); // Para parsear JSON
app.use(express.urlencoded({ extended: true })); // Para parsear URL-encoded
// .use(express.static(join(__dirname, 'public'))); // Archivos estáticos

// Rutas
app.use('/metatron', Routermpresas);


// Configuración de Socket.io
io.on('connection', (socket) => {
    console.log('Nuevo cliente conectado:', socket.id);

    socket.on('chat:message', (data) => {
        console.log('Mensaje recibido:', data);
        // Emitir a todos los clientes
        io.emit('chat:message', data);
    });

    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});

// Configuración del puerto
const PORT = process.env.PORT || 3001;

// Iniciar servidor
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`WebSocket disponible en ws://localhost:${PORT}`);
});