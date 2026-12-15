import React, { useEffect, useState } from 'react';
import EmpleadoForm from '../rh/components/empleadosform';
import EmpleadosLista from '../rh/components/empleadoslista';
import EmpleadosFiltros from '../rh/components/empleadosfiltros';
import { obtenerEmpleados, obtenerEmpleadoPorId } from '../../services/empleadosService';
import EmpleadoDetalle from './components/empleadodetalle';
EmpleadoDetalle
function EmpleadosDashboard() {
    const [empleados, setEmpleados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [busqueda, setbusqueda] = useState('');
    const [empleadoVer, setEmpleadoVer] = useState(null);

    const handleVer = async (empleado) => {
        try {
            // Llamar al endpoint por ID
            const data = await obtenerEmpleadoPorId(empleado.id_empleado);
            if (data.success) {
            setEmpleadoVer(data.data);
            }
        } catch (error) {
            alert(error.message || 'Error al cargar el empleado');
        }
    };

    const cargarEmpleados = async () => {
        try {
            setLoading(true);
            const data = await obtenerEmpleados();
            console.log('Respuesta del backend:', data);

            if (data.success) {
                setEmpleados(data.data);
            }
        } catch (error) {
            setError(error.message || 'Error al cargar los empleados');
        } finally {
            setLoading(false);
        }
    };

    const empleadosFiltrados = empleados.filter((emp) => {
        const texto = busqueda.toLowerCase().trim();
        if(!texto) return true;

        return emp.nombre?.toLowerCase().includes(texto);
    });

    useEffect(() => {
        cargarEmpleados();
    }, []);

    const handleCloseForm = () => {
        setMostrarFormulario(false);
    };

    const handleSubmitForm = async () => {
        await cargarEmpleados();
        setMostrarFormulario(false);
    };

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">👥 Empleados</h1>
                    <p className="text-gray-400 text-sm">Gestión de empleados</p>
                </div>
                <button
                    onClick={() => setMostrarFormulario(true)}
                    className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/25"
                >
                    Agregar Empleado
                </button>
                
            </div>
            <EmpleadosFiltros 
            value={busqueda}
            onChange={setbusqueda}
            placeholder='Buscar empleado por nombre...'/>

            {/* Tabla de empleados */}
            <EmpleadosLista
                empleados={empleadosFiltrados}
                loading={loading}
                error={error}
                onVer={handleVer}
            />

            {/* Modal del formulario */}
            {mostrarFormulario && (
                <EmpleadoForm
                    onClose={handleCloseForm}
                    onSubmit={handleSubmitForm}
                />
            )}

            {empleadoVer && (
            <EmpleadoDetalle
                empleado={empleadoVer}
                onClose={() => setEmpleadoVer(null)}
            />
            )}
        </div>
    );
}

export default EmpleadosDashboard;