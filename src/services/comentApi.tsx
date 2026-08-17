import { api } from "../lib/api";

export const getComment = async (id: number) => {
  try {
    const res = await api.get(`/comments/feed/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createComment = async (id: number, content: any) => {
  try {
    const res = await api.post(`/comments/feed/${id}`, { content });
    console.log(res.data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createCommentLike = async (feedId: number, likeId: number) => {
  try {
    const res = await api.post(`/comments/feed/${feedId}/like/${likeId}`, {});
    console.log(res.data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getCommentLikeStatus = async (feedId: number, likeId: number) => {
  try {
    const res = await api.get(`/comments/feed/${feedId}/like/${likeId}`);
    console.log(res.data);
    return res.data;
  } catch (error) {
    throw error;
  }
};
