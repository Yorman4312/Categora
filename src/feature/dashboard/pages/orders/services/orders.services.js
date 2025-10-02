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

export const OrderServices = {
  async createOrder(data) {
    try {
      const response = await apiClient.post(`/api/order/`, data, getAuthHeaders());
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getAllOrders() {
    try {
      const response = await apiClient.get(`/api/order/`, getAuthHeaders());
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getOrderById(id) {
    try {
      const response = await apiClient.get(`/api/order/${id}`, getAuthHeaders());
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async getAllOrderDetails() {
    try {
      const response = await apiClient.get(`/api/orderDetails/`, getAuthHeaders());
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  async updateOrderStatus(id, status) {
    try {
      console.log('Actualizando pedido:', id, 'a estado:', status);
      
      const response = await apiClient.put(
        `/api/order/${id}/cancel`, 
        { status: status },
        getAuthHeaders()
      );
      
      console.log('Pedido actualizado exitosamente');
      return response.data;
      
    } catch (error) {
      console.error("Error al actualizar estado:", error.response?.data || error.message);
      throw error;
    }
  }
}