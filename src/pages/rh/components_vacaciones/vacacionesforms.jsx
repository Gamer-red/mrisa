import React from 'react';
import { useState, useEffect } from 'react';
import { mostrarHIstorialVacaciones } from '../../../services/vacacionesService';

function ModalDetalleVacaciones({ empleado, onClose, onSolicitar }) {
  const [historial, setHistorial] = useState([]);
  const [loadingHistorial, setLoadingHistorial] = useState(true);
  useEffect(() => {
  const cargarHistorial = async () => {
    try {
      setLoadingHistorial(true);

      const data = await mostrarHIstorialVacaciones(empleado.id_empleado);

      setHistorial(data.data || []);

    } catch (error) {
      console.error('Error al cargar historial:', error);
      setHistorial([]);
    } finally {
      setLoadingHistorial(false);
    }
  };

  cargarHistorial();
}, [empleado.id_empleado]);
  function formatearFecha(fecha) {
  if (!fecha) return '—';
  return new Date(fecha).toISOString().split('T')[0];
}
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {empleado.nombre} {empleado.apellido}
            </h2>
            <p className="text-sm text-gray-400">{empleado.puesto}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
            aria-label="Cerrar"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* CONTENIDO CON SCROLL */}
        <div className="flex-1 overflow-auto px-6 py-5 space-y-6">

          {/* DATOS DEL EMPLEADO */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Datos del empleado
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Fecha de ingreso</p>
                <p className="text-sm text-white">{empleado.fecha_ingreso}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Antigüedad</p>
                <p className="text-sm text-white">{empleado.antiguedad || '—'} años</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Sueldo semanal</p>
                <p className="text-sm text-white">${empleado.sueldo || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Salario diario</p>
                <p className="text-sm text-white">${empleado.salario_diario || '—'}</p>
              </div>
            </div>
          </section>

          {/* RESUMEN DE VACACIONES */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Resumen de vacaciones
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-700/30 rounded-lg p-4 text-center border border-slate-700">
                <p className="text-2xl font-bold text-white">{empleado.dias_correspondientes ?? 0}</p>
                <p className="text-xs text-gray-400 mt-1">Corresponden</p>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4 text-center border border-slate-700">
                <p className="text-2xl font-bold text-blue-400">{empleado.dias_tomados ?? 0}</p>
                <p className="text-xs text-gray-400 mt-1">Tomados</p>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4 text-center border border-slate-700">
                <p className="text-2xl font-bold text-green-400">{empleado.dias_disponibles ?? 0}</p>
                <p className="text-xs text-gray-400 mt-1">Disponibles</p>
              </div>
            </div>
          </section>

          {/* HISTORIAL DE SOLICITUDES */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Historial de solicitudes
            </h3>
            <div className="border border-slate-700 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-800/50">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Inicio</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Fin</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Días</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Prima</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {(historial || []).length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-3 py-4 text-center text-gray-500 text-sm">
                         {loadingHistorial ? 'Cargando...' : 'Sin solicitudes registradas'}
                      </td>
                    </tr>
                  ) : (
                    historial.map((h) => (
                      <tr key={h.id_vacacion}>
                        <td className="px-3 py-2 text-white">{formatearFecha(h.fecha_inicio)}</td>
                        <td className="px-3 py-2 text-white">{formatearFecha(h.fecha_fin)}</td>
                        <td className="px-3 py-2 text-white">{h.dias_tomados}</td>
                        <td className="px-3 py-2 text-white">${h.prima_vacacional}</td>
                        <td className="px-3 py-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                            ${h.estado === 'APROBADA' ? 'bg-green-500/20 text-green-400' :
                              h.estado === 'PENDIENTE' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-red-500/20 text-red-400'}`}>
                            {h.estado}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* PIE CON ACCIONES (opcional, después) */}
        <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
          >
            Cerrar
          </button>
           <button
              onClick={onSolicitar}
              className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition"
            >
              Solicitar vacaciones
            </button>
          </div>
        </div>
      </div>
  );
}
export default ModalDetalleVacaciones;