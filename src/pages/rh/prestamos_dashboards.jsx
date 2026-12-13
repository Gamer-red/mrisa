import React, { useEffect, useState } from 'react';
import PrestacionesLista from './components_prestaciones/prestacioneslista';
import { obtenerEmpleadosPrestaciones, solicitarPrestamo } from '../../../src/services/prestamosService'
import PrestacionForm from './components_prestaciones/prestacionform';
import PrestacionesDetalleModal from './components_prestaciones/prestacionesdetallemodal';

function PrestacionesDashboard() {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoVer, setEmpleadoVer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [historial, setHistorial] = useState([]);
  const [error, setError] = useState(null);

  const handlePrestamoCreado = (nuevoPrestamo) => {
  // Opción A: agregar al historial local (rápido)
  setHistorial((prev) => [...prev, nuevoPrestamo]);

  // Opción B (cuando tengas el endpoint): recargar historial
  // await cargarHistorial(empleadoVer.id_empleado);
};

  const cargarEmpleados = async () => {
    try{
      setLoading(true);
      setError(null);
      const data = await obtenerEmpleadosPrestaciones();
      if(data.success){
        setEmpleados(data.data);
      }
    } catch(err){
      setError(err.message || 'Error al cargar empleado');
    } finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarEmpleados();
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-white">Prestaciones</h1>
      <PrestacionesLista empleados={empleados} loading={loading} error={error} onVer={setEmpleadoVer}/>

      {empleadoVer && !mostrarForm && (
      <PrestacionesDetalleModal
        empleado={empleadoVer}
        onClose={() => setEmpleadoVer(null)}
        onSolicitar={() => setMostrarForm(true)}
      />
    )}


      {mostrarForm && (
  <PrestacionForm
    empleado={empleadoVer}
    onClose={() => setMostrarForm(false)}
    onSave={handlePrestamoCreado}
  />
)}
    </div>
  );
}

export default PrestacionesDashboard;