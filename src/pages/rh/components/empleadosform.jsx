import React, { useState } from 'react';
import { useAuth } from '../../../context/authcontext';
import { crearEmpleado } from '../../../services/empleadosService';

function EmpleadoForm({ onClose, onSubmit }) {
  const [capacitaciones, setCapacitaciones] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editandoIndex, setEditandoIndex] = useState(null);
  const [formData, setFormData] = useState({
    // Información Personal
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    fecha_nacimiento: '',
    telefono: '',
    correo: '',
    curp: '',
    rfc: '',
    nss: '',
    
    // Dirección
    calle: '',
    numero: '',
    colonia: '',
    codigo_postal: '',
    estado: '',
    municipio: '',
    
    // Documentos (archivos)
    docCurp: null,
    docIne: null,
    docActaNacimiento: null,
    docComprobanteDomicilio: null,
    docConstanciaFiscal: null,
    
    // Otros datos
    telefono_emergencia: '',
    contacto_emergencia: '',
    
    // Datos Laborales
    puesto: '',
    departamento: '',
    turno: '',
    fecha_ingreso:'',
    sueldo:'',

    nombre_curso: '',
    fecha: '',
    calificacion: '',
    archivo: null,
  });
  const fecha_hoy = new Date();

  const diferencia = formData.fecha_ingreso? Math.round(( fecha_hoy - new Date(formData.fecha_ingreso)) / (1000* 60 * 60 * 24)): 0;
  const salario_diario = ((formData.sueldo * 4) / 30);
  const Aguinaldo = ((salario_diario * 15) * diferencia / 365);
  // Opciones para listboxes
  const opcionesEstado = ['Seleccionar...', 'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'];
  
  const opcionesTurno = ['Seleccionar...', 'Matutino', 'Vespertino'];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files[0]
    }));
  };

  const handleAbrirAgregar = () => {
    setFormData(prev => ({
    ...prev,
    nombre_curso: '',
    fecha: '',
    calificacion: '',
    archivo: null
}));
    setEditandoIndex(null);
    setMostrarFormulario(true);
  };

  // Abre el form con datos (editar)
  const handleEditar = (index) => {
    setFormData(capacitaciones[index]);
    setEditandoIndex(index);
    setMostrarFormulario(true);
  };

  // Guarda: agrega o actualiza según editandoIndex
  const handleGuardar = () => {
    if (!formData.nombre_curso || !formData.fecha) return;

    if (editandoIndex !== null) {
      // Actualizar
      setCapacitaciones((prev) =>
        prev.map((cap, i) => (i === editandoIndex ? formData : cap))
      );
    } else {
      // Agregar
      setCapacitaciones((prev) => [...prev, formData]);
    }

    // Limpiar
    setFormData({ nombre_curso: '', fecha: '', calificacion: '', archivo: null });
    setEditandoIndex(null);
    setMostrarFormulario(false);
  };

  const handleCancelar = () => {
    setFormData(prev => ({
    ...prev,
    nombre_curso: '',
    fecha: '',
    calificacion: '',
    archivo: null
}));
    setEditandoIndex(null);
    setMostrarFormulario(false);
  };

  const handleEliminar = (index) => {
    setCapacitaciones((prev) => prev.filter((_, i) => i !== index));
  };

  
const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const formDataToSend = new FormData();
        const camposTexto = [
            'nombre', 'apellido_paterno', 'apellido_materno',
            'fecha_nacimiento', 'telefono', 'correo', 'curp', 'rfc', 'nss',
            'calle', 'numero', 'colonia', 'codigo_postal', 'estado', 'municipio',
            'telefono_emergencia', 'contacto_emergencia',
            'puesto', 'departamento', 'turno',
            'fecha_ingreso', 'sueldo'
        ];

        camposTexto.forEach(campo => {
            if (formData[campo] !== '') {
                formDataToSend.append(campo, formData[campo]);
            }
        });

        // Preparar las capacitaciones para el backend
        const capacitacionesEnviar = capacitaciones.map(cap => ({
            curso: cap.nombre_curso,
            fecha_capacitacion: cap.fecha,
            calificacion: cap.calificacion || null
        }));

        // Enviar el arreglo como JSON
        formDataToSend.append(
            'capacitaciones',
            JSON.stringify(capacitacionesEnviar)
        );

        // Enviar al backend
        const response = await crearEmpleado(formDataToSend);

        if (response.success) {
            console.log('Empleado registrado:', response.data);

            alert('Empleado registrado exitosamente');

            if (onSubmit) {
                onSubmit(response.data);
            }

            onClose();
        }

    } catch (error) {
        console.error('Error al registrar:', error);
        alert(error.message || 'Error al registrar empleado');
    }
};

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 sticky top-0 bg-slate-800 z-10">
          <h2 className="text-2xl font-bold text-white">Registro de Empleado</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Sección: Información Personal */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-blue-400 mb-4 border-b border-slate-700 pb-2">Información Personal</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nombre <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Nombre"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Apellido Paterno <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="apellido_paterno"
                  value={formData.apellido_paterno}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Apellido Materno
                </label>
                <input
                  type="text"
                  name="apellido_materno"
                  value={formData.apellido_materno}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Fecha de Nacimiento <span className="text-red-400">*</span>
                </label>
                <input
                  type="date"
                  name="fecha_nacimiento"
                  value={formData.fecha_nacimiento}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Teléfono <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="Ej: 555-123-4567"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Correo Electrónico <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="ejemplo@correo.com"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  CURP <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="curp"
                  value={formData.curp}
                  onChange={handleChange}
                  placeholder="CURP"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors uppercase"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  RFC <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="rfc"
                  value={formData.rfc}
                  onChange={handleChange}
                  placeholder="RFC"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors uppercase"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  NSS <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="nss"
                  value={formData.nss}
                  onChange={handleChange}
                  placeholder="Número de Seguridad Social"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
            </div>
          </div>

          {/* Sección: Dirección */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-blue-400 mb-4 border-b border-slate-700 pb-2">Dirección</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Calle <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="calle"
                  value={formData.calle}
                  onChange={handleChange}
                  placeholder="Calle"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Número <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="numero"
                  value={formData.numero}
                  onChange={handleChange}
                  placeholder="Número"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Colonia <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="colonia"
                  value={formData.colonia}
                  onChange={handleChange}
                  placeholder="Colonia"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Código Postal <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="codigo_postal"
                  value={formData.codigo_postal}
                  onChange={handleChange}
                  placeholder="Código Postal"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Estado <span className="text-red-400">*</span>
                </label>
                <select
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                >
                  {opcionesEstado.map((opcion, index) => (
                    <option key={index} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Municipio <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="municipio"
                  value={formData.municipio}
                  onChange={handleChange}
                  placeholder="Municipio"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
            </div>
          </div>

          {/* Sección: Documentos */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-blue-400 mb-4 border-b border-slate-700 pb-2">Documentos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  CURP <span className="text-red-400">*</span>
                </label>
                <input
                  type="file"
                  name="docCurp"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  INE <span className="text-red-400">*</span>
                </label>
                <input
                  type="file"
                  name="docIne"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Acta de Nacimiento <span className="text-red-400">*</span>
                </label>
                <input
                  type="file"
                  name="docActaNacimiento"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Comprobante de Domicilio <span className="text-red-400">*</span>
                </label>
                <input
                  type="file"
                  name="docComprobanteDomicilio"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Constancia de Situación Fiscal <span className="text-red-400">*</span>
                </label>
                <input
                  type="file"
                  name="docConstanciaFiscal"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  NSS
                </label>
                <input
                  type="file"
                  name="docComprobanteEstudios"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
                />
              </div>
            </div>
          </div>

          {/* ===== SECCIÓN CAPACITACIONES (solo diseño) ===== */}
       <div className="space-y-3">
      {/* ENCABEZADO */}
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
          Capacitaciones
        </h3>
        <button
          type="button"
          onClick={handleAbrirAgregar}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 4v16m8-8H4" strokeLinecap="round" />
          </svg>
          Agregar
        </button>
      </div>
      {/* FORMULARIO DESPLEGABLE */}
      {mostrarFormulario && (
        <div className="relative bg-slate-800/40 border border-slate-700 rounded-lg p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3 pr-6">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Nombre del curso</label>
              <input
                type="text"
                name="nombre_curso"
                value={formData.nombre_curso}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Ej: Seguridad industrial"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Fecha</label>
              <input
                type="date"
                name="fecha"
                value={formData.fecha}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pr-6">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Calificación</label>
              <input
                type="number"
                name="calificacion"
                min="0"
                max="100"
                value={formData.calificacion}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                placeholder="Ej: 95"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Archivo</label>
              <label className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-slate-800 border border-slate-700 text-gray-400 cursor-pointer hover:border-blue-500/50 transition">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="truncate">
                  {formData.archivo ? formData.archivo.name : 'Subir archivo'}
                </span>
                <input type="file" name="archivo" onChange={handleChange} className="hidden" />
              </label>
            </div>
          </div>

          {/* BOTONES DEL FORMULARIO */}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleCancelar}
              className="px-3 py-1.5 text-xs rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleGuardar}
              className="px-3 py-1.5 text-xs rounded-lg bg-green-600 hover:bg-green-500 text-white font-medium transition"
            >
              {editandoIndex !== null ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </div>
      )}

      {/* LISTA DE CAPACITACIONES GUARDADAS */}
      <div className="space-y-2">
        {capacitaciones.map((cap, index) => {
          if (mostrarFormulario && editandoIndex === index) return null;
          return (
          <div
            key={index}
            className="flex items-center justify-between bg-slate-800/40 border border-slate-700 rounded-lg px-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm text-white truncate">{cap.nombre_curso}</p>
              <p className="text-xs text-gray-400">
                {cap.fecha} · Calificación: {cap.calificacion || '—'}
                {cap.archivo && ` · ${cap.archivo.name}`}
              </p>
            </div>
            <div className="flex items-center gap-2 ml-3 shrink-0">
              <button
                type="button"
                onClick={() => handleEditar(index)}
                className="text-gray-400 hover:text-blue-400 transition"
                aria-label="Editar"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M11 4H4v16h16v-7" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleEliminar(index)}
                className="text-gray-500 hover:text-red-400 transition"
                aria-label="Eliminar"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
          );
          })}

        {capacitaciones.length === 0 && !mostrarFormulario && (
          <div className="text-center py-6 border border-dashed border-slate-700 rounded-lg">
            <p className="text-sm text-gray-500">No hay capacitaciones agregadas</p>
          </div>
        )}
      </div>
    </div>


          {/* Sección: Otros Datos */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-blue-400 mb-4 border-b border-slate-700 pb-2">Otros Datos</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Teléfono de Emergencia <span className="text-red-400">*</span>
                </label>
                <input
                  type="tel"
                  name="telefono_emergencia"
                  value={formData.telefono_emergencia}
                  onChange={handleChange}
                  placeholder="Teléfono de Emergencia"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Contacto de Emergencia <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="contacto_emergencia"
                  value={formData.contacto_emergencia}
                  onChange={handleChange}
                  placeholder="Nombre del contacto"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
          </div>
          {/* Sección: Datos Laborales */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-blue-400 mb-4 border-b border-slate-700 pb-2">Datos Laborales</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Puesto <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="puesto"
                  value={formData.puesto}
                  onChange={handleChange}
                  placeholder="Ej: Ingeniero de Producción"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Departamento <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="departamento"
                  value={formData.departamento}
                  onChange={handleChange}
                  placeholder="Ej: Producción"
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Turno <span className="text-red-400">*</span>
                </label>
                <select
                  name="turno"
                  value={formData.turno}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                >
                  {opcionesTurno.map((opcion, index) => (
                    <option key={index} value={opcion}>{opcion}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Fecha de ingreso <span className="text-red-400">*</span>
                </label>
                <input
                  type="date"
                  name="fecha_ingreso"
                  value={formData.fecha_ingreso}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Sueldo <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="sueldo"
                  value={formData.sueldo}
                  onChange={handleChange}
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Aguinaldo <span className="text-red-400">*</span> <span className="text-gray-300">este campo se calucla en eutomatico</span>
                </label>
                <input
                  type="number"
                  name="Aguinaldo"
                  value={Aguinaldo.toFixed(2)}
                  placeholder=""
                  className="w-full bg-slate-700/50 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                  readOnly
                />
              </div>
              <div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-6 border-t border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-white rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/30"
            >
              Registrar Empleado
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default EmpleadoForm;