import api from "./api";

const getMyNotifications = async () => {
  const { data } = await api.get("/notifications");
  return data;
};

const markAsRead = async (id) => {
  const { data } = await api.put(`/notifications/${id}/read`);
  return data.data;
};

const markAllAsRead = async () => {
  const { data } = await api.put("/notifications/read-all");
  return data;
};

const remove = async (id) => {
  const { data } = await api.delete(`/notifications/${id}`);
  return data;
};

export default { getMyNotifications, markAsRead, markAllAsRead, remove };
