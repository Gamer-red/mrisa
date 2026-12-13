import React, { useState } from 'react';
import PrestacionesLista from './components_prestaciones/prestacioneslista';
import PrestacionForm from './components_prestaciones/prestacionform';
import PrestacionesDetalleModal from './components_prestaciones/prestacionesdetallemodal';

function RHPrestacionesDashboard() {
  // Datos de prueba (después vendrán del backend)
  const [empleados] = useState([
    { id_empleado: 1, nombre: 'Juan', apellido: 'Pérez', departamento: 'Producción' },
    { id_empleado: 2, nombre: 'María', apellido: 'López', departamento: 'Almacén' },
    { id_empleado: 3, nombre: 'Pedro', apellido: 'Ramírez', departamento: 'Calidad' },
    { id_empleado: 4, nombre: 'Ana', apellido: 'García', departamento: 'RH' },
  ]);

  const [loading] = useState(false);
  const [error] = useState(null);

  const [empleadoVer, setEmpleadoVer] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [empleadoEditar, setEmpleadoEditar] = useState(null);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-white">Prestaciones</h1>

      <PrestacionesLista
        empleados={empleados}
        loading={loading}
        error={error}
        onVer={setEmpleadoVer}
        onEditar={setEmpleadoEditar}
      />

      {/* Placeholder: luego será el modal de ver */}
      {empleadoVer && !mostrarForm && (
  <PrestacionesDetalleModal
    empleado={empleadoVer}
    onClose={() => setEmpleadoVer(null)}
    onSolicitar={() => setMostrarForm(true)}
  />
)}

// Form de alta
{mostrarForm && (
  <PrestacionForm
    empleado={empleadoVer}
    onClose={() => setMostrarForm(false)}
  />
)}

      {/* Placeholder: luego será el modal de editar */}
      {empleadoEditar && (
        <div className="fixed bottom-4 right-4 bg-slate-800 border border-slate-700 rounded-lg p-4 text-sm text-white shadow-lg">
          <p className="font-semibold mb-1">Editar:</p>
          <p>{empleadoEditar.nombre} {empleadoEditar.apellido}</p>
          <button
            onClick={() => setEmpleadoEditar(null)}
            className="mt-2 text-xs text-gray-400 hover:text-white"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}

export default RHPrestacionesDashboard;