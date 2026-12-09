const API_URL = 'http://localhost:5000/api/vacaciones';

export const mostrarVacaciones = async () => {
    try {
        const response = await fetch(`${API_URL}`, {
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
        console.error('Error en obtener las vacaciones:', error);
        throw error;
    }
};

export const mostrarHIstorialVacaciones = async (id_empleado) => {
    try{
    const response = await fetch(`http://localhost:5000/api/vacaciones/historial/${id_empleado}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'//,
                //'Authorization': `Bearer ${token}`
            }
        });
    const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Error al obtener el historial');
        }
        return data;
    }catch (error) {
        console.error('Error en mostrarHIstorialVacaciones:', error);
        throw error;
    }
}

export const solicitarVacaciones = async (datosVacaciones) => {
    try{
        const response = await fetch(`${API_URL}/solicitarVacaciones`, {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datosVacaciones)
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Error al solicitar vacaciones');
        }
        return data;
    }catch(error){
        console.error('Error al solicitar vacaciones:', error);
        throw error;
    }
}