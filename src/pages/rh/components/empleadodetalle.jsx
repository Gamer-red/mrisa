import { useState } from 'react';
import React  from 'react';

import { calcularAntiguedad, calcularDiasCorresponden } from '../../../../backend/utils/vacaciones';
import { actualizarEmpleado } from '../../../services/empleadosService';
function EmpleadoDetalle({ empleado, onClose, onActualizado }) {
    const [editando, setEditando] = useState(false);
    const [formData, setFormData] = useState({ ...empleado });
    const [guardando, setGuardando] = useState(false);
    const antiguedad = calcularAntiguedad(empleado.fecha_ingreso);
    const diasVacaciones = calcularDiasCorresponden(empleado.fecha_ingreso);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGuardar = async () => {
    try {
      setGuardando(true);
      await actualizarEmpleado(empleado.id_empleado, formData);
      if (onActualizado) onActualizado();
      setEditando(false);
    } catch (error) {
      alert(error.message || 'Error al actualizar');
    } finally {
      setGuardando(false);
    }
  };

  const handleCancelar = () => {
    setFormData({ ...empleado });   // revertir cambios
    setEditando(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

        {/* ENCABEZADO */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {editando ? 'Editar empleado' : `${empleado.nombre} ${empleado.apellido_paterno} ${empleado.apellido_materno}`}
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
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Datos personales</h3>
            <div className="grid grid-cols-2 gap-4">
              <CampoEditable etiqueta="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Fecha de nacimiento" name="fecha_nacimiento" value={formData.fecha_nacimiento} onChange={handleChange} editando={editando} tipo="date" />
              <CampoEditable etiqueta="Apellido paterno" name="apellido_paterno" value={formData.apellido_paterno} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Apellido materno" name="apellido_materno" value={formData.apellido_materno} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="CURP" name="curp" value={formData.curp} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="RFC" name="rfc" value={formData.rfc} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="NSS" name="nss" value={formData.nss} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Teléfono" name="telefono" value={formData.telefono} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Correo" name="correo" value={formData.correo} onChange={handleChange} editando={editando} />
            </div>
          </section>

          {/* DIRECCIÓN */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Dirección</h3>
            <div className="grid grid-cols-2 gap-4">
              <CampoEditable etiqueta="Calle" name="calle" value={formData.calle} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Número" name="numero" value={formData.numero} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Colonia" name="colonia" value={formData.colonia} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Código postal" name="codigo_postal" value={formData.codigo_postal} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Estado" name="estado" value={formData.estado} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Municipio" name="municipio" value={formData.municipio} onChange={handleChange} editando={editando} />
            </div>
          </section>

          {/* CONTACTO DE EMERGENCIA */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Contacto de emergencia</h3>
            <div className="grid grid-cols-2 gap-4">
              <CampoEditable etiqueta="Nombre" name="contacto_emergencia" value={formData.contacto_emergencia} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Teléfono" name="telefono_emergencia" value={formData.telefono_emergencia} onChange={handleChange} editando={editando} />
            </div>
          </section>
          {/* DATOS LABORALES */}
          <section>
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Datos laborales</h3>
            <div className="grid grid-cols-2 gap-4">
              <CampoEditable etiqueta="Puesto" name="puesto" value={formData.puesto} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Departamento" name="departamento" value={formData.departamento} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Turno" name="turno" value={formData.turno} onChange={handleChange} editando={editando} />
              <CampoEditable etiqueta="Fecha de ingreso" name="fecha_ingreso" value={formData.fecha_ingreso} onChange={handleChange} editando={editando} tipo="date" />
              <CampoEditable etiqueta="Sueldo semanal" name="sueldo" value={formData.sueldo} onChange={handleChange} editando={editando} tipo="number" />
              <div>
                <p className="text-xs text-gray-500">Estado</p>
                <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium
                  ${empleado.activo ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {empleado.activo ? 'Activo' : 'Inactivo'}
                </span>
              </div>
            </div>
          </section>
          <section>
        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Resumen calculado
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <CampoEditable etiqueta="Antigüedad" value={`${antiguedad} años`} editando={false} />
          <CampoEditable etiqueta="Días de vacaciones" value={diasVacaciones} editando={false} />
        </div>
      </section>
        </div>

        

        {/* PIE */}
        <div className="px-6 py-4 border-t border-slate-700 flex justify-end gap-3">
          {editando ? (
            <>
              <button
                onClick={handleCancelar}
                className="px-4 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleGuardar}
                disabled={guardando}
                className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {guardando ? 'Guardando...' : 'Guardar'}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
              >
                Cerrar
              </button>
              <button
                onClick={() => setEditando(true)}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-yellow-600 hover:bg-yellow-500 text-white font-medium transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Editar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Componente auxiliar para mostrar un campo
function CampoEditable({ etiqueta, name, value, onChange, editando, tipo = 'text' }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{etiqueta}</p>
      {editando ? (
        <input
          type={tipo}
          name={name}
          value={value || ''}
          onChange={onChange}
          className="w-full mt-1 px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
      ) : (
        <p className="text-sm text-white">{value || '—'}</p>
      )}
    </div>
  );
}

export default EmpleadoDetalle;