import fs from 'fs';
import { parse } from 'csv-parse';
import  pool from '../db.js';
import { saveLog } from "../mongo.js";


// POST /api/upload/cargos
export const uploadCargos = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter : ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.cargo}')`).join(',');
          await pool.query(`INSERT INTO cargo (id, cargo) VALUES ${values}`);
          await saveLog("INSERT_CARGO", { total: rows.length });
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};

// POST /api/upload/editoriales
export const uploadEditoriales = (req, res) => {
  const rows = [];

    fs.createReadStream(req.file.path)
      .pipe(parse({ columns: true, trim: true, delimiter: ';' }))
      .on('data', (row) => rows.push(row))
      .on('end', async () => {
        try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.nombre}')`).join(',');
          await pool.query(`INSERT INTO editorial (id,nombre) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};

// POST /api/upload/categorias
export const uploadCategorias = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter: ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.nombre}')`).join(',');
          await pool.query(`INSERT INTO categoria (id,nombre) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};

// POST /api/upload/autores
export const uploadAutores = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter: ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.nombre}')`).join(',');
          await pool.query(`INSERT INTO autor (id,nombre) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};

// POST /api/upload/clientes
export const uploadClientes = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter: ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.nombre}','${r.telefono}','${r.correo}')`).join(',');
          await pool.query(`INSERT INTO cliente (id,nombre,telefono,correo) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};


// POST /api/upload/empleados
export const uploadEmpleados = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter: ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.nombre}','${r.cargo_id}')`).join(',');
          await pool.query(`INSERT INTO empleado (id,nombre,cargo_id) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};


// POST /api/upload/libros
export const uploadLibros = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter: ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.titulo}','${r.precio}','${r.anio_publicacion}','${r.autor_id}','${r.categoria_id}','${r.editorial_id}')`).join(',');
          await pool.query(`INSERT INTO libro (id,titulo,precio,anio_publicacion,autor_id,categoria_id,editorial_id) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};


// POST /api/upload/prestamo
export const uploadPrestamo = (req, res) => {
  const rows = [];

  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true, delimiter: ';'}))
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      try {
        if (rows.length) {
          const values = rows.map(r => `('${r.id}','${r.fecha_prestamo}','${r.fecha_devolucion}','${r.cliente_id}','${r.empleado_id}','${r.libro_id}')`).join(',');
          await pool.query(`INSERT INTO prestamo (id,fecha_prestamo,fecha_devolucion,cliente_id,empleado_id,libro_id) VALUES ${values}`);
        }
        res.json({ ok: true, total: rows.length });
      } catch (err) {
        res.status(500).json({ error: 'Error insertando datos', detail: err.message });
      } finally {
        fs.unlink(req.file.path, () => {});
      }
    });
};