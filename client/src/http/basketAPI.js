import axios from "axios";
import { API_URL } from "../utils";

export const getBasket = async () => {
  const { data } = await axios.get(`${API_URL}/basket`);
  return data;
};

export const addToBasket = async (deviceId) => {
  const { data } = await axios.post(`${API_URL}/basket/add`, { deviceId });
  return data;
};

export const deleteFromBasket = async (basketDeviceId) => {
  const { data } = await axios.delete(`${API_URL}/basket/remove`, { data: { basketDeviceId } });
  return data;
};
