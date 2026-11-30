"use server";
import api from "./index";

export const createNin = async (data) => {
  try {
    const response = await api.post("/nins", data);

    return { success: true, data: response.data };

  } catch (error) {
    console.error("Error creating NIN:", error.response?.data || error.message);
    
    return { success: false, error: error.response?.data || error.message };
  }
};

export const verifyNin = async (nin) => {
  try {
    const response = await api.get(`/nins/verify-nin/${nin}`);

    return { success: true, data: response.data };

  } catch (error) {
    console.error("Error creating NIN:", error.response?.data || error.message);
    
    return { success: false, error: error.response?.data || error.message };
  }
};
