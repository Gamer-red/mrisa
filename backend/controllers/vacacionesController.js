const { pool } = require('../src/config/db');
const fs = require('fs');
const path = require('path');

const mostrarVacaciones = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                u.id_empleado,
                u.nombre,
                u.apellido_paterno,
                u.puesto,
                u.fecha_ingreso,
                COALESCE(SUM(v.dias_tomados), 0) AS dias_tomados
            FROM empleados u
            LEFT JOIN vacaciones v
                ON v.id_empleado = u.id_empleado
                AND v.estado = 'APROBADA'
            GROUP BY
                u.id_empleado,
                u.nombre,
                u.apellido_paterno,
                u.puesto,
                u.fecha_ingreso
            ORDER BY u.id_empleado;
        `);

        res.status(200).json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        console.error('Error al obtener vacaciones:', error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports ={
    mostrarVacaciones
}