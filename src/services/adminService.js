import api from "./api";

const getDashboard = async () => {
  const { data } = await api.get("/admin/dashboard");
  return data.data;
};

export default { getDashboard };
