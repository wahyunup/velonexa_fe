import { api } from "../lib/api";

export const getFollows = async () => {
  try {
    const res = await api.get("/follows");
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getFollowers = async (id: number) => {
  try {
    const res = await api.get(`/follows/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getFollowersUser = async (id: number) => {
  try {
    const res = await api.get(`/follower/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const Follow = async (id: number) => {
  try {
    const res = await api.post(`/follow/${id}`, {});
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const unfollow = async (id: number) => {
  try {
    const res = await api.delete(`/unfollow/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};