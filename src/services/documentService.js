import api from "./api";

const getMyDocuments = async (documentType) => {
  const { data } = await api.get("/documents", { params: documentType ? { documentType } : {} });
  return data.data;
};

const upload = async (file, documentType, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("documentType", documentType);

  const { data } = await api.post("/documents", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (evt) => {
      if (onProgress && evt.total) onProgress(Math.round((evt.loaded * 100) / evt.total));
    },
  });
  return data.data;
};

const getDownloadUrl = (id) => {
  const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
  return `${base}/documents/${id}/download`;
};

const remove = async (id) => {
  const { data } = await api.delete(`/documents/${id}`);
  return data;
};

export default { getMyDocuments, upload, getDownloadUrl, remove };
