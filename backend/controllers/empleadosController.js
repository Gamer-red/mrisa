const { pool } = require('../src/config/db');
const fs = require('fs');
const path = require('path');

// Función para mover archivos de temp a la carpeta definitiva
const moverArchivos = (empleadoId, files) => {
    const tempPath = path.join(__dirname, '../../uploads/empleados/temp');
    const finalPath = path.join(__dirname, `../../uploads/empleados/${empleadoId}`);
    // Crear la carpeta del empleado si no existe
    if (!fs.existsSync(finalPath)) {
        fs.mkdirSync(finalPath, { recursive: true });
    }
    const rutasArchivos = {};
    const campos = {
        curp_archivo: 'curp',
        ine: 'ine',
        acta_nacimiento: 'acta_nacimiento',
        rfc_archivo: 'rfc',
        comprobante_domicilio: 'comprobante_domicilio',
        nss_archivo: 'nss'
    };
    // Procesar cada campo que tenga archivo
    for (const [campo, nombreArchivo] of Object.entries(campos)) {
        if (files[campo] && files[campo][0]) {
            const archivoTemp = files[campo][0];
            const extension = path.extname(archivoTemp.originalname);
            const nombreFinal = `${nombreArchivo}${extension}`;
            const rutaTemp = archivoTemp.path;
            const rutaFinal = path.join(finalPath, nombreFinal);
            
            // Mover archivo
            fs.renameSync(rutaTemp, rutaFinal);
            
            // Guardar ruta relativa para la base de datos
            rutasArchivos[campo] = `uploads/empleados/${empleadoId}/${nombreFinal}`;
        }
    }
    // Limpiar carpeta temporal si quedó vacía
    if (fs.existsSync(tempPath) && fs.readdirSync(tempPath).length === 0) {
        fs.rmdirSync(tempPath);
    }
    return rutasArchivos;
};

// Controlador para crear nuevo empleado

const crearEmpleado = async (req, res) => {
    const client = await pool.connect();

    try {
        const files = req.files || {};

        const {
            nombre,
            apellido_paterno,
            apellido_materno,
            fecha_nacimiento,
            telefono,
            correo,
            curp,
            rfc,
            nss,
            calle,
            numero,
            colonia,
            codigo_postal,
            estado,
            municipio,
            telefono_emergencia,
            contacto_emergencia,
            puesto,
            departamento,
            turno,
            activo,
            fecha_ingreso,
            sueldo,
            capacitaciones = []
        } = req.body;

        // Convertir capacitaciones si llegan como JSON string
        const capacitacionesArray = typeof capacitaciones === 'string'
            ? JSON.parse(capacitaciones)
            : capacitaciones;

        if (!Array.isArray(capacitacionesArray)) {
            throw new Error('Las capacitaciones deben ser un arreglo');
        }

        // Iniciar transacción
        await client.query('BEGIN');

        // Insertar empleado
        const query = `
            INSERT INTO empleados (
                nombre, apellido_paterno, apellido_materno,
                fecha_nacimiento, telefono, correo, curp, rfc,
                nss, calle, numero, colonia, codigo_postal,
                estado, municipio, telefono_emergencia,
                contacto_emergencia, puesto, departamento,
                turno, activo, fecha_ingreso, sueldo
            )
            VALUES (
                $1, $2, $3, $4, $5, $6, $7, $8,
                $9, $10, $11, $12, $13, $14, $15,
                $16, $17, $18, $19, $20, $21, $22, $23
            )
            RETURNING id_empleado
        `;

        const values = [
            nombre || null,
            apellido_paterno || null,
            apellido_materno || null,
            fecha_nacimiento || null,
            telefono || null,
            correo || null,
            curp || null,
            rfc || null,
            nss || null,
            calle || null,
            numero || null,
            colonia || null,
            codigo_postal || null,
            estado || null,
            municipio || null,
            telefono_emergencia || null,
            contacto_emergencia || null,
            puesto || null,
            departamento || null,
            turno || null,
            activo ?? null,
            fecha_ingreso || null,
            sueldo ?? null
        ];

        const result = await client.query(query, values);

        const id_empleado = result.rows[0].id_empleado;

        // Insertar capacitaciones del empleado
        if (capacitacionesArray.length > 0) {

            const queryCapacitacion = `
                INSERT INTO capacitacion (
                    id_empleado,
                    curso,
                    fecha_capacitacion,
                    archivo,
                    calificacion
                )
                VALUES ($1, $2, $3, $4, $5)
            `;

            for (const cap of capacitacionesArray) {

                await client.query(queryCapacitacion, [
                    id_empleado,
                    cap.curso,
                    cap.fecha_capacitacion || null,
                    cap.archivo || null,
                    cap.calificacion ?? null
                ]);

            }
        }

        // Confirmar transacción
        await client.query('COMMIT');

        res.status(201).json({
            success: true,
            message: 'Empleado registrado exitosamente',
            data: {
                id_empleado
            }
        });

    } catch (error) {

        await client.query('ROLLBACK');

        console.error('Error al crear empleado:', error);

        res.status(500).json({
            success: false,
            message: 'Error al registrar empleado',
            error: error.message
        });

    } finally {
        client.release();
    }
};
// Controlador para obtener todos los empleados (opcional, para la tabla)
const obtenerEmpleados = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT 
                id_empleado,
                nombre,
                apellido_paterno,
                apellido_materno,
                fecha_nacimiento,
                telefono,
                correo,
                curp,
                rfc,
                nss,
                calle,
                numero,
                colonia,
                codigo_postal,
                estado,
                municipio,
                telefono_emergencia,
                contacto_emergencia,
                puesto,
                departamento,
                turno,
                activo
            FROM empleados 
            ORDER BY id_empleado DESC`
        );

        res.json({
            success: true,
            data: result.rows,
            count: result.rows.length
        });
    } catch (error) {
        console.error('Error al obtener empleados:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener empleados',
            error: error.message
        });
    }
};

const obetenerEmpleadoPorId = async (req, res)=> {

    try{
    const { id_empleado } = req.params;
    const query = `SELECT id_empleado,
                nombre,
                apellido_paterno,
                apellido_materno,
                fecha_nacimiento,
                telefono,
                correo,
                curp,
                rfc,
                nss,
                calle,
                numero,
                colonia,
                codigo_postal,
                estado,
                municipio,
                telefono_emergencia,
                contacto_emergencia,
                puesto,
                departamento,
                turno,
                activo,
                fecha_ingreso,
                sueldo
            FROM empleados WHERE id_empleado = $1 `;
    const result = await pool.query(query, [id_empleado]);
    const empleado = result.rows[0];

    if(!empleado){
            return res.status(404).json({
                success:false,
                message:`no se encontro el usuario con el ID: ${id_empleado}`
            });
        }

    res.status(200).json({
        success:true,
        data:empleado
    })

    }catch(error){
        console.error("Error al obtener el empleado por ID", error);

        res.status(500).json({
            success:false,
            message:'Error al obtener el usuario',
            error:error.message
        });
    }
}

const empleadoActualizadoPorId = async (req,res) =>{

    try{
        const { id } = req.params;
    const {
            nombre,
            apellido_paterno,
            apellido_materno,
            fecha_nacimiento,
            telefono,
            correo,
            curp,
            rfc,
            nss,
            calle,
            numero,
            colonia,
            codigo_postal,
            estado,
            municipio,
            telefono_emergencia,
            contacto_emergencia,
            puesto,
            departamento,
            turno,
            activo
    } = req.body;

    const query = 'UPDATE empleados SET nombre = $1, apellido_paterno = $2, apellido_materno = $3, fecha_nacimineto = $4, telefono = $5, correo = $6, curp = $7, rfc = $8, nss = $9, calle = $10, numero = $11, colonia = $12, codigo_postal = $13, estado = $14, municipio = $15, telefono_emergencia = $16, contacto_emergencia = $17, puesto = $18, departamento = $19, turno = $20 RETURNING nombre,apellido_paterno,apellido_materno, fecha_nacimiento,telefono, correo,curp,rfc,  nss,calle, numero, colonia,codigo_postal,estado,municipio, telefono_emergencia,contacto_emergencia,puesto, departamento, turno, activo'

    const values = [
            nombre || null,
            apellido_paterno || null,
            apellido_materno || null,
            fecha_nacimiento || null,
            telefono || null,
            correo || null,
            curp || null,
            rfc || null,
            nss || null,
            calle || null,
            numero || null,
            colonia || null,
            codigo_postal || null,
            estado || null,
            municipio || null,
            telefono_emergencia || null,
            contacto_emergencia || null,
            puesto || null,
            departamento || null,
            turno || null,
            activo || null
        ];
    const result = await pool.query(query,values);
    const empleadoActualizado = result.rows[0];

    res.status(200).json({
            success:true,
            message: 'empleado actualizado correctamente',
            data: empleadoActualizado
        });

    }catch(error){
        console.error('Error al al actualizar el empleado:', error);

         res.status(500).json({
            success:false,
            message: 'Errro al actualizar el empleado',
            error: error.message
        });
    }            
}

const bajaEmpleadoPorId = async (req, res)=> {
    try{
        const { id } = req.params;

        const query = 'UPDATE empleados SET activo = false where id_empleado = $1';

        const result = await pool.query(query,[id]);
        const empleado = result.rows[0];

        res.status(200).json({
            success:true,
            data:empleado
        })

    }catch(error){

        console.error('Error al dar de baja al empleado', error);

        res.status(500).json({
            success:false,
            message:'Error al obtener al empleado',
            error:error.message
        });

    }
}

const actualizarEmpleado = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre,
      apellido_paterno,
      apellido_materno,
      fecha_nacimiento,
      telefono,
      correo,
      curp,
      rfc,
      nss,
      calle,
      numero,
      colonia,
      codigo_postal,
      estado,
      municipio,
      telefono_emergencia,
      contacto_emergencia,
      puesto,
      departamento,
      turno,
      fecha_ingreso,
      sueldo,
    } = req.body;

    // Validar que el empleado exista
    const existe = await pool.query(
      'SELECT id_empleado FROM empleados WHERE id_empleado = $1',
      [id]
    );
    if (existe.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No se encontró el empleado con ID: ${id}`,
      });
    }

    const query = `
      UPDATE empleados SET
        nombre = $1,
        apellido_paterno = $2,
        apellido_materno = $3,
        fecha_nacimiento = $4,
        telefono = $5,
        correo = $6,
        curp = $7,
        rfc = $8,
        nss = $9,
        calle = $10,
        numero = $11,
        colonia = $12,
        codigo_postal = $13,
        estado = $14,
        municipio = $15,
        telefono_emergencia = $16,
        contacto_emergencia = $17,
        puesto = $18,
        departamento = $19,
        turno = $20,
        fecha_ingreso = $21,
        sueldo = $22
      WHERE id_empleado = $23
      RETURNING *
    `;

    const values = [
      nombre,
      apellido_paterno,
      apellido_materno,
      fecha_nacimiento || null,
      telefono,
      correo,
      curp,
      rfc,
      nss,
      calle,
      numero,
      colonia,
      codigo_postal,
      estado,
      municipio,
      telefono_emergencia,
      contacto_emergencia,
      puesto,
      departamento,
      turno,
      fecha_ingreso || null,
      sueldo,
      id,
    ];

    const result = await pool.query(query, values);

    res.status(200).json({
      success: true,
      message: 'Empleado actualizado exitosamente',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error al actualizar el empleado', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el empleado',
      error: error.message,
    });
  }
};
module.exports = {
    crearEmpleado,
    obtenerEmpleados,
    moverArchivos,
    obetenerEmpleadoPorId,
    empleadoActualizadoPorId,
    bajaEmpleadoPorId,
    actualizarEmpleado
};