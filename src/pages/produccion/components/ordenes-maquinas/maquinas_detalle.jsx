import React from 'react';

const Maquinas_detalle = ({ isOpen,onClose, maquina, loading }) => {
  const estadoColor = {
    Operativa: 'bg-green-500/20 text-green-400 border-green-500/30',
    Mantenimiento: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Inactiva: 'bg-red-500/20 text-red-400 border-red-500/30',
    Fuera_de_servicio: 'bg-red-500/20 text-red-400 border-red-500/30',
  };
  if (!isOpen) return null;
    if (loading) {
      return (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
              <p className="text-white">Cargando información de la máquina...</p>
          </div>
      );
  }

  if (!maquina) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {maquina.nombre}
            </h2>
            <p className="text-sm text-gray-400">
              {maquina.tipo} · ID #{maquina.id_maquina}
            </p>
          </div>
        </div>

        {/* CONTENIDO SCROLLEABLE */}
        <div className="overflow-y-auto px-6 py-5 space-y-6">

          {/* BADGES: ESTADO + CRÍTICA */}
          <div className="flex flex-wrap items-center gap-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${estadoColor[maquina.estado_operativo] || 'bg-slate-700 text-gray-300 border-slate-600'}`}>
              <span className="w-2 h-2 rounded-full bg-current mr-2" />
              {maquina.estado_operativo || 'Sin estado'}
            </span>

            {maquina.es_critica && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border bg-red-500/20 text-red-400 border-red-500/30">
                <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Máquina crítica
              </span>
            )}
          </div>

          {/* SECCIÓN: DATOS GENERALES */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Datos generales
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Campo label="ID de máquina" valor={maquina.id_maquina} />
              <Campo label="Nombre" valor={maquina.nombre} />
              <Campo label="Tipo" valor={maquina.tipo} />
              <Campo label="Estado operativo" valor={maquina.estado_operativo} />
            </div>
          </div>

          {/* SECCIÓN: NOTAS */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Notas
            </h3>
            <div className="bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3">
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                {maquina.notas || 'Sin notas registradas.'}
              </p>
            </div>
          </div>

        </div>

        {/* PIE */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-700">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-300 bg-slate-700 hover:bg-slate-600 transition"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};

// Subcomponente reutilizable para mostrar un campo
const Campo = ({ label, valor }) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-sm text-gray-200 font-medium break-words">
      {valor !== null && valor !== undefined && valor !== '' ? valor : '—'}
    </p>
  </div>
);

export default Maquinas_detalle;