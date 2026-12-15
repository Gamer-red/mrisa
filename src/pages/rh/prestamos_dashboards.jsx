import React, { useEffect, useState } from 'react';
import PrestacionesLista from './components_prestaciones/prestacioneslista';
import { obtenerEmpleadosPrestaciones, historialPrestamos, Cambiarestado } from '../../../src/services/prestamosService'
import PrestacionForm from './components_prestaciones/prestacionform';
import PrestacionesDetalleModal from './components_prestaciones/prestacionesdetallemodal';
import EmpleadosFiltros from './components/empleadosfiltros';
function PrestacionesDashboard() {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoVer, setEmpleadoVer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [historial, setHistorial] = useState([]);
  const [loadingHistorial, setLoadingHistorial] = useState(false);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');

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

  const empleadosFiltrados = empleados.filter((emp) => {
  const texto = busqueda.toLowerCase().trim();
  if (!texto) return true;
  return emp.nombre?.toLowerCase().includes(texto);
});

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const handleVer = async (empleado) => {
    setEmpleadoVer(empleado);
    setLoadingHistorial(true);
    try {
      const data = await historialPrestamos(empleado.id_empleado);
      if (data.success) setHistorial(data.data);
    } catch (err) {
      console.error(err);
      setHistorial([]);
    } finally {
      setLoadingHistorial(false);
    }
  };

   const handlePrestamoCreado = async () => {
    // Recargar historial del empleado actual
    if (empleadoVer) {
      const data = await historialPrestamos(empleadoVer.id_empleado);
      if (data.success) setHistorial(data.data);
    }
  };

  const handleCambiarEstado = async (idPrestamo, nuevoEstado) => {
    try{
      await Cambiarestado(idPrestamo,nuevoEstado);

      const data = await historialPrestamos(empleadoVer.id_empleado);
      if(data.success) setHistorial(data.data);
    }catch(error){
      alert(error.message || 'Error al cambiar estado');
    }
  };
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-white">Prestaciones</h1>

      <EmpleadosFiltros 
      value={busqueda}
      onChange={setBusqueda}
      placeholder="Buscar por nombre, departamento o puesto..."
      />

      <PrestacionesLista 
      empleados={empleadosFiltrados} 
      loading={loading} 
      error={error} 
      onVer={handleVer}/>

      {empleadoVer && !mostrarForm && (
        <PrestacionesDetalleModal
          empleado={empleadoVer}
          historial={historial}
          loadingHistorial={loadingHistorial}
          onClose={() => { setEmpleadoVer(null); setHistorial([]); }}
          onSolicitar={() => setMostrarForm(true)}
          onCambiarEstado={handleCambiarEstado}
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