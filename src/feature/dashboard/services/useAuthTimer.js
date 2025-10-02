// archivo: useAuthTimer.js
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const EXPIRY_THRESHOLD_MS = 60 * 1000; // 1 minuto para la alerta

export const useAuthTimer = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkTokenExpiry = () => {
      const expiryString = localStorage.getItem('tokenCategora');
      const token = expiryString.tokenCategora;
      if (!token) {
        // No hay token/expiración, salir del loop.
        return;
      }

      const expiryTime = parseInt(expiryString, 10);
      const currentTime = new Date().getTime();
      const timeRemaining = expiryTime - currentTime;

      // 1. Alerta de Expiración Cercana (UX)
      if (timeRemaining > 0 && timeRemaining <= EXPIRY_THRESHOLD_MS) {
        // Muestra la alerta de que queda 1 minuto
        alert(`🚨 ¡Tu sesión va a expirar en menos de 1 minuto! 🚨`);
      }
      
      // 2. Expulsión por Expiración de Tiempo (si el usuario no hizo peticiones)
      if (timeRemaining <= 0) {
        console.log("🔃 Expiración detectada por temporizador. Redireccionando. 🔃");
        localStorage.removeItem('tokenCategora');
        localStorage.removeItem('usersCategora');
        navigate('/'); // Redirección limpia de React Router
      }
    };

    // Configura el chequeo cada 10 segundos
    const intervalId = setInterval(checkTokenExpiry, 10000); 

    // Limpia el intervalo cuando el componente se desmonte
    return () => clearInterval(intervalId);
  }, [navigate]);
};