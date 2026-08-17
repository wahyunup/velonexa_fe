import { api } from "../lib/api";

export const createNotification = async (data: any) => {
  try {
    const res = await api.post("/notification", data);
    console.log("notification output ===>", res.data);
    return res.data;
  } catch (error: any) {
    console.log("create notification galat/error", error.response?.data?.msg);
  }
};

export const getNotif = async () => {
  try {
    const res = await api.get("/notifications");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateNotif = async (id: number) => {
  try {
    const res = await api.patch(`/notification/${id}/read-notif`, {});
    return res.data;
  } catch (error) {
    throw error;
  }
};
 