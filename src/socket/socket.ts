import { io } from "socket.io-client";
import { getToken } from "../services/userApi";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? "https://velonexa-be.vercel.app";

export const socket = io(SOCKET_URL, {
  path: "/api/socket-io/socket.io",
  withCredentials: true,
  autoConnect: false,
  transports: ["websocket"],
  auth: (callback) => {
    void getToken().then((token) => callback({ token }));
  },
});
