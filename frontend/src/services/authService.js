
import api from "./api";

const authService = {
  forgotPassword: async (email) => {
    const response = await api.post(
      "/auth/forgot-password",
      { email }
    );

    return response.data;
  },

  resetPassword: async (token, newPassword) => {
    const response = await api.post(
      `/auth/reset-password/${token}`,
      { newPassword }
    );

    return response.data;
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await api.put(
      "/auth/change-password",
      { currentPassword, newPassword }
    );

    return response.data;
  }
};

export default authService;
