import { api } from "../lib/api";

export const getChat = async () => {
  try {
    const res = await api.get("/chats");
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const getChatCurrentUser = async (target_id: number) => {
  try {
    const res = await api.get(`/chat/${target_id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const createNewChat = async (message: string, target_id: number) => {
  try {
    const res = await api.post(`/chat/${target_id}`, { message });
    return res;
  } catch (error) {
    throw error;
  }
};
 