import api from "./api";

const getMyTasks = async (status) => {
  const { data } = await api.get("/tasks", { params: status ? { status } : {} });
  return data.data;
};

const updateStatus = async (id, status) => {
  const { data } = await api.put(`/tasks/${id}/status`, { status });
  return data.data;
};

const createTask = async (payload) => {
  const { data } = await api.post("/tasks", payload);
  return data.data;
};

export default { getMyTasks, updateStatus, createTask };
