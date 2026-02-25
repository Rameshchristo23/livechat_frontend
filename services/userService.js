import api from "./api";

export const getAllUsers = async () => {
  const { data } = await api.get("/users");
  return data;
};

export const searchUsers = async (name) => {
  const { data } = await api.get(`/users/search?name=${encodeURIComponent(name)}`);
  return data;
};
