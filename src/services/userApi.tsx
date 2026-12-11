import { api } from "../lib/api";

export const getToken = async () => {
  try {
    const res = await api.get("/token");
    return res.data?.accessToken ?? null;
  } catch {
    // 401 means no valid refresh token — user is not authenticated
    // 403 means refresh token is invalid/expired
    // Either way, return null so the caller can redirect to login
    return null;
  }
};

export const getAllUser = async () => {
  try {
    const res = await api.get("/users");
    return Array.isArray(res.data?.data) ? res.data.data : [];
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : error);
    return [];
  }
};

export const searchUsers = async (query: string) => {
  const res = await api.get(`/users/search?q=${encodeURIComponent(query)}`);
  return Array.isArray(res.data?.data) ? res.data.data : [];
};

export const getUserDetail = async () => {
  try {
    const res = await api.get("/user");
    return res.data;
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : error);
  }
};

export const editUser = async (data: object) => {
  const res = await api.patch("/user/edit", data);
  return res.data;
};

export const detailUser = async (id: number) => {
  const res = await api.get(`/user-detail/${id}`);
  return res.data;
};

export const uploadPhotoUser = async (file: FormData) => {
  const res = await api.patch("/user/upload-image", file);
  return res.data;
};
