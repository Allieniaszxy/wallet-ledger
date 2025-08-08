import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const fetchTransactions = async () => {
  const res = await axios.get(`${BASE_URL}/transactions`);
  return res.data;
};
export const createTransaction = async (data: string) => {
  const res = await axios.post(`${BASE_URL}/transactions`, data);
  return res.data;
};
