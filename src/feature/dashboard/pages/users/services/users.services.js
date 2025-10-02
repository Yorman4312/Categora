import { apiClient } from '../../../services/axios.config'

const getToken = () => {
  try {
    const storedData = localStorage.getItem("tokenCategora");
    if (storedData) {
      const userInfo = JSON.parse(storedData);
      return userInfo.tokenCategora;
    }
    return null;
  } catch (error) {
    console.error("Error al obtener el token:", error);
    return null;
  }
}

// Helper para obtener headers con token
const getAuthHeaders = () => {
  const token = getToken();
  return {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };
}

export const UserServices = {
  async getAllUsers() {
    try {
      const response = await apiClient.get(`/api/users/`, getAuthHeaders());
      return response.data
    } catch (error) {
      console.error(error)
    }
  }
}