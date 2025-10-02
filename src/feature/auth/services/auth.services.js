import axios from "axios"
const server = "https://stockandpedidosapi.onrender.com";

export const authServices = {
  async register(data) {
    try {
      const response = await axios.post(server+'/api/users/auth/register', data);

      const storedUsers = localStorage.getItem("usersCategora");
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      
      users.push(response.data);
      localStorage.setItem("usersCategora", JSON.stringify(users));
      
      return {
        success: true,
        user: response.data
      }
    } catch (err) {
      console.error(err);
      return {
        success: false,
        message: err.response?.data?.message || "Error desconocido"
      }
    }
  },

  async login(data) {
    try {
      const response = await axios.post(server+'/api/auth/login/', data);
      const expiresInMinutes = 15;
      const now = new Date().getTime();
      const expiryTime = now + (expiresInMinutes * 60 * 1000)

      const userInfo = {
        tokenCategora : response.data.token,
        expireIn : expiryTime.toString(),
        userData : response.data.user
      };

      localStorage.setItem("tokenCategora", JSON.stringify(userInfo));

      return {
        success: true,
        user: response.data
      }
    } catch (err) {
      console.error(err);
      return {
        success: false,
        message: err.response?.data?.message || "Error desconocido"
      }
    }
  }
}