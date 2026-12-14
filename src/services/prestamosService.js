const API_URL = 'http://localhost:5000/api/prestamos';

export const solicitarPrestamo = async (payload) => {
    try {
        const response = await fetch(`${API_URL}/solicitarPrestamo`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload),
        });
        const texto = await response.text();
        if (!response.ok) {
            throw new Error(`Error HTTP ${response.status}: ${texto}`);
        }
        const data = JSON.parse(texto);
        return data;
    } catch (error) {
        console.error('Error en solicitar el prestamo:', error);
        throw error;
    }
}

export const historialPrestamos = async (id_empleado) => {
    try {
        const response = await fetch(`${API_URL}/historial/${id_empleado}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const texto = await response.text();
        if (!response.ok) {
            throw new Error(`Error HTTP ${response.status}: ${texto}`);
        }
        const data = JSON.parse(texto);
        return data;
    } catch (error) {
        console.error('Error en el endpoint:', error);
        throw error;
    }
}

export const Cambiarestado = async (id_prestamos, estado) => {
    try {
        const response = await fetch(`${API_URL}/historial/${id_prestamos}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ estado }),
        });
        const texto = await response.text();
        if (!response.ok) {
            throw new Error(`Error HTTP ${response.status}: ${texto}`);
        }
        const data = JSON.parse(texto);
        return data;
    } catch (error) {
        console.error('Error en el endpoint:', error);
        throw error;
    }
}

export const obtenerEmpleadosPrestaciones = async () => {
  try {
    const response = await fetch(`${API_URL}/empleados`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error al obtener empleados');
    }

    return data;
  } catch (error) {
    console.error('Error en obtenerEmpleadosPrestaciones:', error);
    throw error;
  }
};