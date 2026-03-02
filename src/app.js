import express from 'express';
import uploadRoutes from './routes/upload.routes.js';
import consultaRoutes from "./routes/consultas.routes.js";
import logsRoutes from "./routes/logs.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

// app de express -> utilizar metodos es un manipulador de peticiones https (req, res)
const app = express();

app.use(express.json());
app.use('/consultas', consultaRoutes);
app.use(uploadRoutes);
app.use(logsRoutes);    

app.use(errorHandler);


export default app; 