import { useEffect, useState } from 'react';
import VacacionesLista from './components_vacaciones/vacacioneslista';
import { mostrarVacaciones } from '../../services/vacacionesService';
function RHVacaciones(){
    const [vacaciones, setVacaciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const cargarVacaciones = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await mostrarVacaciones();

            console.log('Respuesta', data);

            if (data.success) {
                setVacaciones(data.data);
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
                <button
                    onClick={() => setMostrarFormulario(true)}
                    className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/25"
                >
                    Agregar Empleado
                </button>
                
            </div>
            {/* Tabla de empleados */}
            <VacacionesLista
                vacaciones={vacaciones}
                loading={loading}
                error={error}
            />            
        </div>
    );
}
export default RHVacaciones;