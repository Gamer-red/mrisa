import { useEffect, useState } from 'react';
import VacacionesLista from './components_vacaciones/vacacioneslista';
import { mostrarVacaciones, mostrarHIstorialVacaciones } from '../../services/vacacionesService';
import  ModalDetalleVacaciones  from './components_vacaciones/vacacionesforms';
import ModalSolicitarVacaciones from './components_vacaciones/solicitarvacionesforms';
import { calcularDiasCorresponden, calcularAntiguedad } from '../../../backend/utils/vacaciones';
function RHVacaciones(){
    const [vacaciones, setVacaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [seleccionado, setSeleccionado] = useState(null);
    const [historial, setHistorial] = useState([]);
    const [loadingHistorial, setLoadingHistorial] = useState(false);
    const [mostrarSolicitud, setMostrarSolicitud] = useState(false);

    const handleVerClick = async (empleado) => {
    setSeleccionado(empleado);
    setLoadingHistorial(true);

  try {
    const data = await mostrarHIstorialVacaciones(empleado.id_empleado);
    if (data.success) {
      setHistorial(data.data);
    }
  } catch (err) {
    console.error(err);
    setHistorial([]);
  } finally {
    setLoadingHistorial(false);
  }
};

    const cargarVacaciones = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await mostrarVacaciones();

            console.log('Respuesta', data);

            if (data.success) {
                const empleadosConCalculos = data.data.map((emp) => {
                const corresponden = calcularDiasCorresponden(
                    emp.fecha_ingreso
                );
                const tomados = Number(emp.dias_tomados) || 0;
                const antiguedad = calcularAntiguedad(emp.fecha_ingreso);
                const salario_diario = emp.sueldo ? (emp.sueldo * 4) / 30 : 0;
                
                    console.log('empleado:', emp.nombre, {
                        fecha_ingreso: emp.fecha_ingreso,
                        corresponden,
                        dias_tomados_raw: emp.dias_tomados,
                        tomados,
                        disponibles: corresponden - tomados
                    });

                return {
                    ...emp,
                    dias_correspondientes: corresponden,
                    dias_tomados: tomados,
                    dias_disponibles: corresponden - tomados,
                    antiguedad,
                    salario_diario
                };
            });

                setVacaciones(empleadosConCalculos);
            }

        } catch (err) {
            setError(err.message || 'Error al cargar vacaciones');

        } finally {
            setLoading(false);
        }
    };
     useEffect(() => {
        cargarVacaciones();
    }, []);
    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white"> Vacaciones</h1>
                    <p className="text-gray-400 text-sm">Gestión de vacaciones</p>
                </div>
            </div>
            {/* Tabla de empleados */}
            <VacacionesLista
                vacaciones={vacaciones}
                loading={loading}
                error={error}
                onVerClick={handleVerClick}
            />
            {seleccionado && (
            <ModalDetalleVacaciones
                empleado={seleccionado}
                historial={historial}
                loadingHistorial={loadingHistorial}
                onClose={() => { setSeleccionado(null); setHistorial([]); }}
                onSolicitar={() => setMostrarSolicitud(true)}
            />
            )}
            {seleccionado && mostrarSolicitud && (
            <ModalSolicitarVacaciones
                empleado={seleccionado}
                onClose={() => setMostrarSolicitud(false)}
                onSave={(data) => {
                console.log('Solicitud:', data);
                // Aquí irá el guardado, después
                }}
            />
            )}            
        </div>
    );
}
export default RHVacaciones;