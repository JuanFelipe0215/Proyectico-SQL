import { Router } from 'express';
import multer from 'multer';

import * as u from '../controllers/upload.controller.js';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// OJO: en Express debe empezar con "/"
router.post('/api/upload/cargo', upload.single('archivo'), u.uploadCargos); //'archivo' -> lo que debe de ir en postgres al llamar el archivo
router.post('/api/upload/editorial', upload.single('archivo'), u.uploadEditoriales);
router.post('/api/upload/categorias', upload.single('archivo'), u.uploadCategorias);
router.post('/api/upload/autor', upload.single('archivo'), u.uploadAutores);
router.post('/api/upload/clientes', upload.single('archivo'), u.uploadClientes);
router.post('/api/upload/empleados', upload.single('archivo'), u.uploadEmpleados);
router.post('/api/upload/libros', upload.single('archivo'), u.uploadLibros);
router.post('/api/upload/prestamo', upload.single('archivo'), u.uploadPrestamo);


export default router;