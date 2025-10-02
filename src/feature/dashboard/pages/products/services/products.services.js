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

export const ProductServices = {
  async createProduct(data) {
    try {
      const response = await apiClient.post(`/api/products/`, data, getAuthHeaders());
      return response
    } catch (error) {
      console.error(error)
    }
  },

  async getAllProducts() {
    try {
      const response = await apiClient.get(`/api/products/`, getAuthHeaders());
      return response.data
    } catch (error) {
      console.error(error)
    }
  },

  async getProductById(id) {
    try {
      const reponse = await apiClient.get(`/api/products/${id}`, getAuthHeaders());
      return reponse.data
    } catch (error) {
      console.error(error)
    }
  },

  async updateProduct(id, data) {
    try {
      const response = await apiClient.put(`/api/products/${id}/`, data, getAuthHeaders());
      return response.data
    } catch (error) {
      console.error(error)
    }
  },

  async deleteProduct(id) {
    try {
      const response = await apiClient.delete(`/api/products/${id}/`, getAuthHeaders());
      return response
    } catch (error) {
      console.error(error)
    }
  }
}