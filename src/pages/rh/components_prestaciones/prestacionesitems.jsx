import React from 'react';

function PrestacionesItems({ empleado, onVer }) {
  return (
    <tr className="hover:bg-slate-700/30 transition-colors">
      <td className="px-4 py-3 text-white">{empleado.nombre}</td>
      <td className="px-4 py-3 text-white">{empleado.apellido_paterno}</td>
      <td className="px-4 py-3 text-white">{empleado.apellido_materno}</td>
      <td className="px-4 py-3 text-gray-300">{empleado.departamento}</td>
      <td className="px-4 py-3 text-gray-300">{empleado.puesto}</td>
      <td className="px-4 py-3">
        <button
          onClick={() => onVer(empleado)}
          className="p-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/40 text-blue-400 transition-colors"
          title="Ver prestaciones"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </button>
      </td>
    </tr>
  );
}

export default PrestacionesItems;