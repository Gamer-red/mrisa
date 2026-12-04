const API_URL = 'http://localhost:5000/api/vacaciones';

export const mostrarVacaciones = async () => {
    try {
        const response = await fetch(`${API_URL}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        console.log('URL:', `${API_URL}`);
        console.log('Status:', response.status);
        console.log('Content-Type:', response.headers.get('content-type'));

        const texto = await response.text();

        console.log('Respuesta del servidor:', texto);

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