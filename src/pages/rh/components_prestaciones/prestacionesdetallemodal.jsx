import React, { useState } from 'react';

function PrestacionesDetalleModal({ empleado, historial = [], loadingHistorial, onClose, onSolicitar, onCambiarEstado }) {
  // Historial local (después vendrá del backend)
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {empleado.nombre} {empleado.apellido}
            </h2>
            <p className="text-sm text-gray-400">{empleado.departamento}</p>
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
        <div className="flex-1 overflow-auto px-6 py-5 space-y-5">

         {/* RESUMEN */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-700/30 rounded-lg p-4 text-center border border-slate-700">
              <p className="text-2xl font-bold text-white">{historial.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total</p>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-4 text-center border border-slate-700">
              <p className="text-2xl font-bold text-blue-400">
                {historial.filter((h) => h.estado === 'PRESTADO').length}
              </p>
              <p className="text-xs text-gray-400 mt-1">Activas</p>
            </div>
            <div className="bg-slate-700/30 rounded-lg p-4 text-center border border-slate-700">
              <p className="text-2xl font-bold text-green-400">
                {historial.filter((h) => h.estado === 'DEVUELTO').length}
              </p>
              <p className="text-xs text-gray-400 mt-1">Devueltas</p>
            </div>
          </div>
          

          {/* HISTORIAL */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Historial de prestaciones
            </h3>
            <div className="border border-slate-700 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-800/50">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Artículo</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Cantidad</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Entrega</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Devolución</th>
                    <th className="px-3 py-2 text-left text-xs text-gray-400">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {loadingHistorial ? (
                    <tr>
                      <td colSpan="5" className="px-3 py-4 text-center text-gray-500 text-sm">
                        Cargando historial...
                      </td>
                    </tr>
                  ) : historial.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-3 py-4 text-center text-gray-500 text-sm">
                        Sin prestaciones registradas
                      </td>
                    </tr>
                  ) : (
                    historial.map((h) => (
                      <tr key={h.id_prestamos} className="hover:bg-slate-700/30 transition-colors">
                        <td className="px-3 py-2 text-white">{h.equipo}</td>
                        <td className="px-3 py-2 text-white">{h.cantidad}</td>
                        <td className="px-3 py-2 text-gray-300">{h.fecha_entrega || '—'}</td>
                        <td className="px-3 py-2 text-gray-300">{h.fecha_devolucion || '—'}</td>
                        <td className="px-3 py-2">
                          <select 
                          value={h.estado}
                          disabled={h.estado !== 'PRESTADO'}
                          onChange={(e) => {
                            const nuevoEstado = e.target.value;
                            const confirmar = window.confirm(
                              `¿Cambiar estado de "${h.estado}" a "${nuevoEstado}"?`
                            );
                            if (confirmar) {
                              onCambiarEstado(h.id_prestamos, nuevoEstado);
                            }
                          }}
                          className={`px-2 py-0.5 rounded-full text-xs font-medium
                            ${h.estado === 'PRESTADO' ? 'bg-blue-500/20 text-blue-400' :
                              h.estado === 'DEVUELTO' ? 'bg-green-500/20 text-green-400' :
                              h.estado === 'DAÑADO' ? 'bg-red-500/20 text-red-400' :
                              'bg-gray-500/20 text-gray-400'} ${h.estado !== 'PRESTADO' ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}>
                            <option value="PRESTADO">Prestado</option>
                            <option value="DEVUELTO">Devuelto</option>
                            <option value="DAÑADO">Dañado</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* PIE CON ACCIONES */}
        <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
          >
            Cerrar
          </button>
          <button
            onClick={onSolicitar}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 4v16m8-8H4" strokeLinecap="round" />
            </svg>
            Solicitar préstamo
          </button>
        </div>
      </div>
    </div>
  );
}

export default PrestacionesDetalleModal;