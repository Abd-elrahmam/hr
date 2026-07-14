import api from "./api";

const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data.data;
};

const register = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data.data;
};

const logout = async () => {
  await api.post("/auth/logout");
};

const getMe = async () => {
  const { data } = await api.get("/auth/me");
  return data.data;
};

const changePassword = async (currentPassword, newPassword) => {
  const { data } = await api.put("/auth/change-password", { currentPassword, newPassword });
  return data;
};

export default { login, register, logout, getMe, changePassword };
