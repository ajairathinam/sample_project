import api from "../api";

type LoginPayload = {
  username: string;
  password: any;
};

export const login = async (payload: LoginPayload) => {
console.log(payload)
  const res = await api.post("auth/login", payload);
  console.log(payload)
  return res.data;
};
