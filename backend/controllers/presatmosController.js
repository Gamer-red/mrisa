const { pool } = require('../src/config/db');

const solicitarPrestamo = async (req, res) =>{
    try{
         const {
            id_empleado,
            articulo,
            cantidad,
            fecha_entrega,
        } = req.body;

        const estado = 'PRESTADO';

        const values = [
            id_empleado,
            articulo,
            cantidad,
            fecha_entrega,
            estado
        ];
         const query = `INSERT INTO prestamos (id_empleado, equipo, cantidad, fecha_entrega, estado) VALUES ($1, $2, $3, $4, $5) RETURNING id_prestamos, id_empleado, equipo, cantidad, fecha_entrega, estado`;

         const result = await pool.query(query, values);
         const nuevoPrestamo = result.rows[0];
         res.status(201).json({
            success: true,
            message: 'prestamo registrado exitosamente',
            data: nuevoPrestamo
        });
    }catch(error){
        console.error('Error al solicitar el prestamo:', error);
        res.status(500).json({
            success: false,
            message: 'Error al crear el prestamo;',
            error: error.message
        });
    }
}

const historialPrestamos = async (req, res) => {
    try{
        const { id_empleado } = req.params;

        const query = ` SELECT id_prestamos, equipo, fecha_entrega, fecha_devolucion,cantidad, estado
            FROM prestamos
            WHERE id_empleado = $1
            ORDER BY id_prestamos DESC;`
        const result = await pool.query(query, [id_empleado]);
        const prestamo = result.rows;
        res.status(200).json(
            {success:true,
            data:prestamo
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

const Cambiarestado = async (req, res) => {
    try {
    const { id_prestamos } = req.params;
    const { estado } = req.body;

    // Validar estado permitido
    const estadosValidos = ['PRESTADO', 'DEVUELTO', 'DAÑADO'];
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({ success: false, message: 'Estado inválido' });
    }

    const actual = await pool.query(
      'SELECT estado FROM prestamos WHERE id_prestamos = $1',
      [id_prestamos]
    );
    if (actual.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Prestación no encontrada' });
    }
    if (actual.rows[0].estado !== 'PRESTADO') {
      return res.status(400).json({
        success: false,
        message: 'No se puede cambiar el estado de una prestación ya finalizada',
      });
    }
    const query = estado === 'DEVUELTO'
      ? `UPDATE prestamos SET estado = $1, fecha_devolucion = CURRENT_DATE WHERE id_prestamos = $2 RETURNING *`
      : `UPDATE prestamos SET estado = $1 WHERE id_prestamos = $2 RETURNING *`;

    const result = await pool.query(query, [estado, id_prestamos]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Prestación no encontrada' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar', error: error.message });
  }
}

const obtenerEmpleadosPrestaciones = async (req, res) => {
  try {
    const query = `
      SELECT 
        id_empleado,
        nombre,
        apellido_paterno,
        apellido_materno,
        departamento,
        puesto
      FROM empleados
      ORDER BY apellido_paterno, apellido_materno, nombre
    `;

    const result = await pool.query(query);

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener empleados',
      error: error.message,
    });
  }
};


module.exports = {
    solicitarPrestamo,
    historialPrestamos,
    Cambiarestado,
    obtenerEmpleadosPrestaciones
}