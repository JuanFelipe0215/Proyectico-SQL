import pool from "../db.js";
import { saveLog } from "../mongo.js";


export async function consulta1(req, res) {
    const sql = `
        SELECT p.id,
        p.fecha_prestamo,
        p.fecha_devolucion,
        c.nombre AS cliente,
        e.nombre AS empleado,
        l.titulo AS libro
        FROM prestamo p
        JOIN cliente c  ON c.id = p.cliente_id
        JOIN empleado e ON e.id = p.empleado_id
        JOIN libro l    ON l.id = p.libro_id;
    `;

    try {
        const [rows] = await pool.query(sql);

        // log de consulta 
        await saveLog("SELECT_CONSULTA1", {
            total: rows.length,
            method: req.method,
            route: req.originalUrl,
        });

        return res.json(rows);
    } catch (err) {
        await saveLog("ERROR_CONSULTA1", { message: err.message });
        return res.status(500).json({ error: "Error en consulta1", detail: err.message });
    }
}