"use server";
import api from "./index";

export const createUserPassword = async (userId, password) => {
  try {
    const response = await api.post(`/users/create-password/${userId}`, {password});

    return { success: true, data: response.data };

  } catch (error) {
    console.error("Error creating password:", error.response?.data || error.message);
    
    return { success: false, error: error.response?.data || error.message };
  }
};