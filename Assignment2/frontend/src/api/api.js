import axios from 'axios';

const API_URL = 'http://localhost:3001/api/portfolios';

export const getPortfolios = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getPortfolioById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createPortfolio = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const updatePortfolio = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};