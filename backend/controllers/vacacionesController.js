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
                u.sueldo,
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
                u.fecha_ingreso,
                u.sueldo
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

const mostrarHIstorialVacaciones = async (req, res) => {
    try{
        const { id_empleado } = req.params;

        const query = ` SELECT id_vacacion, fecha_inicio, fecha_fin, dias_tomados,              prima_vacacional, estado
            FROM vacaciones
            WHERE id_empleado = $1
            ORDER BY fecha_inicio DESC;`
        const result = await pool.query(query, [id_empleado]);
        const vacaciones = result.rows;
        res.status(200).json(
            {success:true,
            data:vacaciones
        })

    }catch(error){
         console.error("Error al obtener el historial por ID", error);

        res.status(500).json({
            success:false,
            message:'Error al obtener el usuario',
            error:error.message
        });
    }
}

const solicitarVacaiones = async (req, res) =>{
    try{
         const {
            id_empleado,
            fecha_inicio,
            fecha_fin,
            dias_tomados,
            prima_vacacional,
        } = req.body;

        const estado = 'APROBADO';

        const values = [
            id_empleado,
            fecha_inicio,
            fecha_fin,
            dias_tomados,
            prima_vacacional,
            estado
        ];
         const query = `INSERT INTO vacaciones (id_empleado, fecha_inicio, fecha_fin, dias_tomados, prima_vacacional, estado) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id_vacacion, id_empleado, fecha_inicio, fecha_fin, dias_tomados, prima_vacacional, estado`;

         const result = await pool.query(query, values);
         const nuevasVacaciones = result.rows[0];
         res.status(201).json({
            success: true,
            message: 'vacaciones registradas exitosamente',
            data: nuevasVacaciones
        });
    }catch(error){
        console.error('Error al solicitar las vacaciones:', error);
        res.status(500).json({
            success: false,
            message: 'Error al crear la materia;',
            error: error.message
        });
    }
}

module.exports ={
    mostrarVacaciones,
    mostrarHIstorialVacaciones,
    solicitarVacaiones
}