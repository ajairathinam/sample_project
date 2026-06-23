import api from "../api";
type RegisterPayload = {
  username: string;
  email:any;
  password: any;
};

export const register = async (payload: RegisterPayload) => {
console.log(payload)
  const res = await api.post("/users", payload);
  console.log(payload)
  return res.data;
};
