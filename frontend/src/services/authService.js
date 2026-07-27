import api from "./api";

export const registerUser = async (data) => {
  const res = await api.post("/auth/register", data);
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
  }
  return res;
};

export const loginUser = async (data) => {
  const res = await api.post("/auth/login", data);
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
  }
  return res;
};

export const logoutUser = async () => {
  const res = await api.post("/auth/logout");
  localStorage.removeItem("token");
  return res;
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
};