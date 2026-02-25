import api from "./api";

export const getChatHistory = async (userId) => {
  const { data } = await api.get(`/messages/${userId}`);
  return data;
};

export const sendChatMessage = async (payload) => {
  const formData = new FormData();
  formData.append("receiver", payload.receiver);
  if (payload.message) formData.append("message", payload.message);
  if (payload.image) formData.append("image", payload.image);

  const { data } = await api.post("/messages", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return data;
};

export const markMessagesRead = async (userId) => {
  const { data } = await api.put(`/messages/read/${userId}`);
  return data;
};
