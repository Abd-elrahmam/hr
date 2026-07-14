import api from "./api";

const getProfile = async () => {
  const { data } = await api.get("/employees/me");
  return data.data;
};

const updateProfile = async (payload) => {
  const { data } = await api.put("/employees/me", payload);
  return data.data;
};

const uploadPhoto = async (file) => {
  const formData = new FormData();

  formData.append("photo", file);

  const { data } = await api.put(
    "/employees/upload-photo",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data.data;
};

export default {
  getProfile,
  updateProfile,
  uploadPhoto,
};