import React, { useEffect, useState } from 'react';
import EmpleadoForm from '../rh/components/empleadosform';
import EmpleadosLista from '../rh/components/empleadoslista';
import EmpleadosFiltros from '../rh/components/empleadosfiltros';
import { obtenerEmpleados, obtenerEmpleadoPorId } from '../../services/empleadosService';
import EmpleadoDetalle from './components/empleadodetalle';
function EmpleadosDashboard() {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [mostrarForm, setMostrarForm] = useState(false);
  const [empleadoVer, setEmpleadoVer] = useState(null);

  const cargarEmpleados = async () => {
    try {
      setLoading(true);
      const data = await obtenerEmpleados();
      if (data.success) setEmpleados(data.data);
    } catch (err) {
      setError(err.message || 'Error al cargar los empleados');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const empleadosFiltrados = empleados.filter((emp) => {
    const texto = busqueda.toLowerCase().trim();
    if (!texto) return true;
    return emp.nombre?.toLowerCase().includes(texto);
  });

  // --- VER / EDITAR (dentro de EmpleadoDetalle) ---
  const handleVer = async (empleado) => {
    try {
      const data = await obtenerEmpleadoPorId(empleado.id_empleado);
      if (data.success) setEmpleadoVer(data.data);
    } catch (err) {
      alert(err.message || 'Error al cargar el empleado');
    }
  };

  const handleActualizado = async () => {
    await cargarEmpleados();
    if (empleadoVer) {
      const data = await obtenerEmpleadoPorId(empleadoVer.id_empleado);
      if (data.success) setEmpleadoVer(data.data);
    }
  };

  // --- ALTA (EmpleadoForm) ---
  const handleAgregar = () => setMostrarForm(true);

  const handleSubmitForm = async () => {
    await cargarEmpleados();
    setMostrarForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">👥 Empleados</h1>
          <p className="text-gray-400 text-sm">Gestión de empleados</p>
        </div>
        <button
          onClick={handleAgregar}
          className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/25"
        >
          Agregar Empleado
        </button>
      </div>

      <EmpleadosFiltros
        value={busqueda}
        onChange={setBusqueda}
        placeholder="Buscar empleado por nombre..."
      />

      <EmpleadosLista
        empleados={empleadosFiltrados}
        loading={loading}
        error={error}
        onVer={handleVer}
      />

      {/* Alta */}
      {mostrarForm && (
        <EmpleadoForm
          onClose={() => setMostrarForm(false)}
          onSubmit={handleSubmitForm}
        />
      )}

      {/* Ver / Editar */}
      {empleadoVer && !mostrarForm && (
        <EmpleadoDetalle
          empleado={empleadoVer}
          onClose={() => setEmpleadoVer(null)}
          onActualizado={handleActualizado}
        />
      )}
    </div>
  );
}

export default EmpleadosDashboard;