import pool from "../db.js";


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

    const [rows] = await pool.query(sql);
    return res.json(rows);
}