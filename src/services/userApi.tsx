import { api } from "../lib/api";

export const getToken = async () => {
  try {
    const res = await api.get("/token");
    return res.data?.accessToken ?? null;
  } catch (error: any) {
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
  } catch (error: any) {
    console.log(error.response?.data ?? error.message);
    return [];
  }
};

export const searchUsers = async (query: string) => {
  try {
    const res = await api.get(`/users/search?q=${encodeURIComponent(query)}`);
    return Array.isArray(res.data?.data) ? res.data.data : [];
  } catch (error: any) {
    console.log(error.response?.data ?? error.message);
    return [];
  }
};

export const getUserDetail = async () => {
  try {
    const res = await api.get("/user");
    return res.data;
  } catch (error: any) {
    console.log(error.response?.data ?? error.message);
  }
};

export const editUser = async (data: any) => {
  try {
    const res = await api.patch("/user/edit", data);
    console.log("edit user", res.data);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const detailUser = async (id: number) => {
  try {
    const res = await api.get(`/user-detail/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const uploadPhotoUser = async (file: any) => {
  try {
    const res = await api.patch("/user/upload-image", file);
    return res.data;
  } catch (error) {
    throw error;
  }
};
