import { $authHost, $host } from "./index";

export const createType = async (type) => {
  const {data} = await $authHost.post("/api/type", type);
  return data;
};

export const fetchTypes = async () => {
  const {data} = await $host.get("/api/type");
  return data;
};

export const createBrand = async (brand) => {
  const {data} = await $authHost.post("/api/brand", brand);
  return data;
};

export const fetchBrands = async () => {
  const {data} = await $host.get("/api/brand");
  return data;
};

export const createDevice = async (device) => {
  const {data} = await $authHost.post("/api/device", device);
  return data;
};

export const fetchDevices = async (typeId, brandId, page, limit = 9, searchTerm = "", sortPrice = "", sortRating = "") => {
  const params = {
    type: typeId,
    brand: brandId,
    page,
    limit
  };
  
  if (searchTerm) params.name = searchTerm;
  if (sortPrice) params.sortPrice = sortPrice;
  if (sortRating) params.sortRating = sortRating;
  
  const {data} = await $host.get("/api/device", {params});
  
  return data;
};

export const fetchOneDevices = async (id) => {
  const {data} = await $host.get("/api/device/" + id);
  return data;
};

export const deleteDevice = async (id) => {
  const {data} = await $authHost.delete("/api/device/" + id);
  return data;
};

export const getBasket = async () => {
  const {data} = await $authHost.get("/api/basket");
  return data;
};

export const addToBasket = async (deviceId) => {
  const {data} = await $authHost.post("/api/basket/add", { deviceId });
  return data;
};

export const removeFromBasket = async (basketDeviceId) => {
  const {data} = await $authHost.delete("/api/basket/remove", { data: { basketDeviceId } });
  return data;
};

export const clearBasket = async () => {
  const {data} = await $authHost.delete("/api/basket/clear");
  return data;
};

export const getDeviceRating = async (deviceId) => {
  const {data} = await $host.get("/api/rating/" + deviceId);
  return data;
};

export const setDeviceRating = async (deviceId, rate) => {
  const {data} = await $authHost.post("/api/rating", { deviceId, rate });
  return data;
};

export const createFeedback = async (deviceId, content) => {
  const {data} = await $authHost.post("/api/feedback", { deviceId, content });
  return data;
};

export const getFeedbacks = async (deviceId) => {
  const {data} = await $host.get("/api/feedback/" + deviceId);
  return data;
};

export const getUserFeedbacks = async () => {
  const {data} = await $authHost.get("/api/feedback/my");
  return data;
};

export const deleteFeedback = async (id) => {
  const {data} = await $authHost.delete("/api/feedback/" + id);
  return data;
};

export const checkout = async () => {
  const { data } = await $authHost.post("/api/basket/checkout");
  return data;
};

export const getStatistics = async () => {
  const { data } = await $authHost.get("/api/statistics");
  return data;
};

export const deleteAllStatistics = async () => {
  const { data } = await $authHost.delete("/api/statistics");
  return data;
};

export const updateDevice = async (id, data) => {
  const { data: result } = await $authHost.put(`/api/device/${id}`, data);
  return result;
};