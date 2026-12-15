import React from 'react';

import { calcularAntiguedad, calcularDiasCorresponden } from '../../../../backend/utils/vacaciones';
function EmpleadoDetalle({ empleado, onClose }) {
    const antiguedad = calcularAntiguedad(empleado.fecha_ingreso);
    const diasVacaciones = calcularDiasCorresponden(empleado.fecha_ingreso);
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {empleado.nombre} {empleado.apellido_paterno} {empleado.apellido_materno}
            </h2>
            <p className="text-sm text-gray-400">
              {empleado.puesto} · {empleado.departamento}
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

        {/* CONTENIDO CON SCROLL */}
        <div className="flex-1 overflow-auto px-6 py-5 space-y-6">

          {/* DATOS PERSONALES */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Datos personales
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Campo etiqueta="Nombre" valor={empleado.nombre} />
              <Campo etiqueta="Fecha de nacimiento" valor={empleado.fecha_nacimiento} />
              <Campo etiqueta="Apellido paterno" valor={empleado.apellido_paterno} />
              <Campo etiqueta="Apellido materno" valor={empleado.apellido_materno} />
              <Campo etiqueta="CURP" valor={empleado.curp} />
              <Campo etiqueta="RFC" valor={empleado.rfc} />
              <Campo etiqueta="NSS" valor={empleado.nss} />
              <Campo etiqueta="Teléfono" valor={empleado.telefono} />
              <Campo etiqueta="Correo" valor={empleado.correo} />
            </div>
          </section>

          {/* DIRECCIÓN */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Dirección
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Campo etiqueta="Calle" valor={empleado.calle} />
              <Campo etiqueta="Número" valor={empleado.numero} />
              <Campo etiqueta="Colonia" valor={empleado.colonia} />
              <Campo etiqueta="Código postal" valor={empleado.codigo_postal} />
              <Campo etiqueta="Estado" valor={empleado.estado} />
              <Campo etiqueta="Municipio" valor={empleado.municipio} />
            </div>
          </section>

          {/* CONTACTO DE EMERGENCIA */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Contacto de emergencia
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Campo etiqueta="Nombre" valor={empleado.contacto_emergencia} />
              <Campo etiqueta="Teléfono" valor={empleado.telefono_emergencia} />
            </div>
          </section>

          {/* DATOS LABORALES */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
              Datos laborales
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Campo etiqueta="Puesto" valor={empleado.puesto} />
              <Campo etiqueta="Departamento" valor={empleado.departamento} />
              <Campo etiqueta="Turno" valor={empleado.turno} />
              <Campo etiqueta="Fecha de ingreso" valor={empleado.fecha_ingreso} />
              <Campo etiqueta="Sueldo semanal" valor={empleado.sueldo} />
              <Campo etiqueta="Antigüedad" valor={`${antiguedad} años`} />
              <Campo etiqueta="Días de vacaciones" valor={diasVacaciones} />
              <div>
                <p className="text-xs text-gray-500">Estado</p>
                <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium
                  ${empleado.activo ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {empleado.activo ? 'Activo' : 'Inactivo'}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* PIE */}
        <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

// Componente auxiliar para mostrar un campo
function Campo({ etiqueta, valor }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{etiqueta}</p>
      <p className="text-sm text-white">{valor || '—'}</p>
    </div>
  );
}

export default EmpleadoDetalle;