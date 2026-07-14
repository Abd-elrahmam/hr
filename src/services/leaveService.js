import api from "./api";

const createLeave = async (payload) => {
  const { data } = await api.post("/leaves", payload);
  return data.data;
};

const getMyLeaves = async (status) => {
  const { data } = await api.get("/leaves", { params: status ? { status } : {} });
  return data.data;
};

const cancelLeave = async (id) => {
  const { data } = await api.delete(`/leaves/${id}`);
  return data;
};

const getBalance = async () => {
  const { data } = await api.get("/leaves/balance");
  return data.data.leaveBalance;
};

export default { createLeave, getMyLeaves, cancelLeave, getBalance };
