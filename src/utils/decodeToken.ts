import { jwtDecode } from "jwt-decode";

export const decodeToken = <T>(token: string | null | undefined): T | null => {
  if (typeof token !== "string" || token.length === 0) return null;

  try {
    return jwtDecode<T>(token);
  } catch {
    return null;
  }
};
