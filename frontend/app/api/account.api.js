"use server";
import api from "./index";

export const createAccount = async (nin) => {
  try {
    const response = await api.post("/accounts", {nin});

    return { success: true, data: response.data };

  } catch (error) {
    console.error("Error creating account:", error.response?.data || error.message);
    
    return { success: false, error: error.response?.data || error.message };
  }
};