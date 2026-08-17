import { api } from "../lib/api";

export const getBookmark = async (user_id: number) => {
  try {
    const res = await api.get(`/bookmark/${user_id}`);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const createBookmark = async (feed_id: number) => {
  try {
    const res = await api.post(`/bookmark-feed/${feed_id}`, {});
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

