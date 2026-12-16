import React from 'react';
import { useState, useEffect } from 'react';
import { maquinaActualizada } from '../../../../services/maquinasService';

const Maquinas_detalle = ({ isOpen,onClose, maquina, loading, onActualizar }) => {
  const [editando, setEditando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [formData, setFormData] = useState({
      nombre: '',
      tipo: '',
      estado_operativo: '',
      notas: '',
      es_critica: false
  });
  const estadoColor = {
    Operativa: 'bg-green-500/20 text-green-400 border-green-500/30',
    Mantenimiento: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Inactiva: 'bg-red-500/20 text-red-400 border-red-500/30',
    Fuera_de_servicio: 'bg-red-500/20 text-red-400 border-red-500/30',
  };
  useEffect(() => {
      if (maquina) {
          setFormData({
              nombre: maquina.nombre || '',
              tipo: maquina.tipo || '',
              estado_operativo: maquina.estado_operativo || '',
              notas: maquina.notas || '',
              es_critica: maquina.es_critica ?? false
          });

          setEditando(false);
      }
  }, [maquina]);
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
        ...prev,
        [name]: value
    }));
};

const handleActualizar = async () => {
    try {
        setGuardando(true);

        const datos = {
            ...formData,
            es_critica: formData.es_critica === true ||
                        formData.es_critica === 'true'
        };

        const response = await maquinaActualizada(
            maquina.id_maquina,
            datos
        );

        if (response.success) {
            alert('Máquina actualizada correctamente');

            if (onActualizar) {
                await onActualizar(response.data);
            }

            setEditando(false);
            onClose();
        }

    } catch (error) {
        alert(error.message || 'Error al actualizar la máquina');
    } finally {
        setGuardando(false);
    }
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
          <div className="flex gap-2">

        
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

            {editando ? (
                <div>
                    <label className="block text-sm text-gray-400 mb-2">
                        ¿Es una máquina crítica?
                    </label>

                    <select
                        name="es_critica"
                        value={String(formData.es_critica)}
                        onChange={handleChange}
                        className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500"
                    >
                        <option value="false">No - Máquina no crítica</option>
                        <option value="true">Sí - Máquina crítica</option>
                    </select>
                </div>
            ) : (
                <div>
                    {maquina.es_critica ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border bg-red-500/20 text-red-400 border-red-500/30">
                            <svg
                                className="w-3.5 h-3.5 mr-1.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            Máquina crítica
                        </span>
                    ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border bg-slate-500/20 text-gray-400 border-slate-500/30">
                            Máquina no crítica
                        </span>
                    )}
                </div>
            )}
          </div>

          {/* SECCIÓN: DATOS GENERALES */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Datos generales
            </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <Campo
                    label="ID de máquina"
                    valor={maquina.id_maquina}
                />

                {editando ? (
                    <>
                        <CampoInput
                            label="Nombre"
                            name="nombre"
                            valor={formData.nombre}
                            onChange={handleChange}
                        />

                        <CampoInput
                            label="Tipo"
                            name="tipo"
                            valor={formData.tipo}
                            onChange={handleChange}
                        />

                        <CampoSelect
                            label="Estado operativo"
                            name="estado_operativo"
                            valor={formData.estado_operativo}
                            onChange={handleChange}
                            opciones={['ACTIVA', 'EN_MANTENIMIENTO', 'INACTIVA']}
                        />
                    </>
                ) : (
                    <>
                        <Campo label="Nombre" valor={maquina.nombre} />
                        <Campo label="Tipo" valor={maquina.tipo} />
                        <Campo label="Estado operativo" valor={maquina.estado_operativo} />
                    </>
                )}

            </div>
          </div>

          {editando ? (
                <div>
                    <label className="block text-sm text-gray-400 mb-2">
                        Notas
                    </label>

                    <textarea
                        name="notas"
                        value={formData.notas}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Agrega observaciones de la máquina..."
                        className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 resize-none"
                    />
                </div>
            ) : (
                <Campo
                    label="Notas"
                    valor={maquina.notas || 'Sin notas registradas'}
                />
            )}
        </div>

        {/* PIE */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-700">
            {!editando ? (
            <button
                onClick={() => setEditando(true)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm"
            >
                Editar
            </button>
        ) : (
            <>
                <button
                    onClick={() => {
                        setFormData({
                            nombre: maquina.nombre || '',
                            tipo: maquina.tipo || '',
                            estado_operativo: maquina.estado_operativo || '',
                            notas: maquina.notas || '',
                            es_critica: maquina.es_critica ?? false
                        });
                        setEditando(false);
                    }}
                    className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg text-sm"
                >
                    Cancelar
                </button>

                <button
                    onClick={handleActualizar}
                    disabled={guardando}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm disabled:opacity-50"
                >
                    {guardando ? 'Guardando...' : 'Guardar cambios'}
                </button>
            </>
        )}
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
const CampoInput = ({ label, name, valor, onChange }) => {
    return (
        <div>
            <label className="block text-sm text-gray-400 mb-2">
                {label}
            </label>

            <input
                type="text"
                name={name}
                value={valor}
                onChange={onChange}
                className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500"
            />
        </div>
    );
};

const CampoSelect = ({ label, name, valor, onChange, opciones }) => {
    return (
        <div>
            <label className="block text-sm text-gray-400 mb-2">
                {label}
            </label>

            <select
                name={name}
                value={valor}
                onChange={onChange}
                className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500"
            >
                {opciones.map((opcion) => (
                    <option key={opcion} value={opcion}>
                        {opcion.replaceAll('_', ' ')}
                    </option>
                ))}
            </select>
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