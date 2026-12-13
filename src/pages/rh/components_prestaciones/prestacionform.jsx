import React from 'react';

function PrestacionForm({ empleado, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-lg overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">Nueva prestación</h2>
            <p className="text-sm text-gray-400">
              {empleado.nombre} {empleado.apellido} · {empleado.departamento}
            </p>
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

        {/* CONTENIDO */}
        <div className="px-6 py-5 space-y-4">

          {/* Equipo + Cantidad */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-xs text-gray-400 mb-1">Equipo / Artículo</label>
              <input
                type="text"
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Ej: Camisa talla M"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Cantidad</label>
              <input
                type="number"
                min="1"
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="1"
              />
            </div>
          </div>

          {/* Fecha de préstamo */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">Fecha de préstamo</label>
            <input
              type="date"
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          
        </div>

        {/* PIE */}
        <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
          >
            Cancelar
          </button>
          <button
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

export default PrestacionForm;