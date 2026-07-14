import api from "./api";

const checkIn = async (lat, lng) => {
  const { data } = await api.post("/attendance/check-in", { lat, lng });
  return data;
};

const checkOut = async (lat, lng) => {
  const { data } = await api.post("/attendance/check-out", { lat, lng });
  return data;
};

const getToday = async () => {
  const { data } = await api.get("/attendance/today");
  return data.data;
};

const getHistory = async (params = {}) => {
  const { data } = await api.get("/attendance/history", { params });
  return data;
};

const getSummary = async () => {
  const { data } = await api.get("/attendance/summary");
  return data.data;
};

export default { checkIn, checkOut, getToday, getHistory, getSummary };
