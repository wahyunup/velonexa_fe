import { api } from "../lib/api";

export const createFeed = async (useForm: any) => {
  try {
    const res = await api.post("/feed", useForm);
    console.log("hasil bikin feed", res.data);
    return res.data;
  } catch (error: any) {
    console.log("gagal mendapatkan feed", error.response?.data?.msg);
  }
};

export const getFeeds = async () => {
  try {
    const res = await api.get("/feeds-explore");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteFeed = async (feed_id: number) => {
  try {
    const res = await api.delete(`/feed/${feed_id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getFeed = async (page: number) => {
  try {
    const res = await api.get(`/feeds?page=${page}&limit=3`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
 