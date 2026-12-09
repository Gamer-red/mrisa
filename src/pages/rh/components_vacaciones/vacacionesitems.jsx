import React from 'react';

function VacacionesItems({vacacion, onVerClick}){
    return(
    <tr className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-3 py-2 whitespace-nowrap text-sm text-white">{vacacion.nombre}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-sm text-white">{vacacion.puesto}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-sm text-white">{new Date(vacacion.fecha_ingreso).toLocaleDateString('es-MX')}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-sm text-white">{vacacion.dias_correspondientes}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-sm text-white">{vacacion.dias_tomados}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-sm text-white">{vacacion.dias_disponibles}</td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        {/* Botón Ver */}
                        <button
                          onClick={onVerClick}
                          className="p-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/40 text-blue-400 transition-colors"
                          title="Ver detalles"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
    )
}
export default VacacionesItems;