import api from "./api";
import { setStoredUser, setToken, clearStorage } from "./storage";

export async function registerUser(payload: {
  displayName: string;
  avatar: string;
  ageGroup: string;
  gender: string;
  password: string;
}) {
  const response = await api.post("/auth/register", payload);
  const { token, user } = response.data.data;

  setToken(token);
  setStoredUser(user);

  return response.data;
}

export async function loginUser(payload: {
  displayName: string;
  password: string;
}) {
  const response = await api.post("/auth/login", payload);
  const { token, user } = response.data.data;

  setToken(token);
  setStoredUser(user);

  return response.data;
}

export async function fetchMe() {
  const response = await api.get("/auth/me");
  return response.data;
}

export function logoutUser() {
  clearStorage();
}