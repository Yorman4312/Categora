// archivo: axios.config.js (Nuevo archivo, o puedes hacerlo en products.services.js)

import axios from 'axios';
const server = 'https://stockandpedidosapi.onrender.com';

// 1. Crea una instancia de Axios
export const apiClient = axios.create({
  baseURL: server,
  // Aquí puedes configurar encabezados por defecto si siempre son necesarios
});

// 2. Interceptor de Respuesta para el Desalojo Inmediato
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si la API devuelve un 401 (Unauthorized) o 403 (Forbidden)
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn("Token expirado o no válido. Forzando cierre de sesión.");
      
      // Limpia el almacenamiento y redirige
      localStorage.removeItem('authToken');
      localStorage.removeItem('authExpiry');
      
      // NOTA: La redirección directa aquí es difícil en React. 
      // La mejor práctica es usar un evento o un hook global (ver Paso 3)
      // Por ahora, forzaremos un hard redirect si es necesario, 
      // pero el Paso 3 ofrece una forma más limpia.
      window.location.href = '/'; 
    }
    return Promise.reject(error);
  }
);