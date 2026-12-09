import { useState } from 'react';
import { solicitarVacaciones } from '../../../services/vacacionesService';
solicitarVacaciones
function ModalSolicitarVacaciones({ empleado, onClose, onSave }) {
  const [formData, setFormData] = useState({
    fecha_inicio: '',
    fecha_fin: '',
    notas: '',
  });
  const handleSolicitar  = async (e) => {
    try {
        const datosVacaciones = {
            id_empleado: empleado.id_empleado,
            fecha_inicio: formData.fecha_inicio,
            fecha_fin: formData.fecha_fin,
            dias_tomados: diasSolicitados,
            prima_vacacional: primaVacacional,
            estado: 'Pendiente'
        };

        const response = await solicitarVacaciones(datosVacaciones);

        alert(response.message);

        onSave(response.data);
        onClose();

    } catch (error) {
        console.error('Error al guardar solicitud:', error);
        alert(error.message);
    }
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
    const calcularDias = () => {
    if (!formData.fecha_inicio || !formData.fecha_fin) return 0;

    const inicio = new Date(formData.fecha_inicio);
    const fin = new Date(formData.fecha_fin);

    if (fin < inicio) return 0;

    const diff = Math.floor((fin - inicio) / (1000 * 60 * 60 * 24)) + 1;
    return diff;
    ``};
    const diasSolicitados = calcularDias();

    const primaVacacional = empleado.salario_diario
  ? empleado.salario_diario * 0.25 * diasSolicitados
  : 0;

    const excedeDisponibles = diasSolicitados > empleado.dias_disponibles;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-md overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">Solicitar vacaciones</h2>
            <p className="text-sm text-gray-400">
              {empleado.nombre} {empleado.apellido}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* CONTENIDO */}
        <div className="px-6 py-5 space-y-4">

          {/* Días disponibles (referencia) */}
          <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-700 flex justify-between items-center">
            <span className="text-sm text-gray-400">Días disponibles</span>
            <span className="text-lg font-bold text-green-400">
              {empleado.dias_disponibles}
            </span>
          </div>

          {/* Fechas */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Fecha inicio</label>
              <input
                type="date"
                name="fecha_inicio"
                value={formData.fecha_inicio}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Fecha fin</label>
              <input
                type="date"
                name="fecha_fin"
                value={formData.fecha_fin}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>

          {/* Días solicitados */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">Días solicitados</label>
            <input
              type="text"
              value={diasSolicitados}
              readOnly
              className={`w-full px-3 py-2 text-sm rounded-lg bg-slate-700/50 border text-white cursor-not-allowed ${excedeDisponibles? 'border-red-500 text-red-400': 'border-slate-700'
              }`}         
            />
          </div>

          {/* Prima vacacional */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">Prima vacacional (25%)</label>
            <input
              type="text"
              value={`$${primaVacacional.toFixed(2)}`}
              readOnly
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-700/50 border border-slate-700 text-white cursor-not-allowed"
            />
          </div>

          {/* Notas */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">Notas (opcional)</label>
            <textarea
              name="notas"
              value={formData.notas}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
              placeholder="Observaciones..."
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
            onClick={handleSolicitar}
            disabled={diasSolicitados === 0 || excedeDisponibles}
            className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
            Solicitar
            </button>
        </div>
      </div>
    </div>
  );
}

export default ModalSolicitarVacaciones;