import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export interface Transaction {
  _id: string;
  date: string;
  description: string;
  type: 'credit' | 'debit';
  amount: number;
  runningBalance: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTransactionData {
  type: 'credit' | 'debit';
  amount: number;
  description: string;
}

const api = {
  getAllTransactions: async (): Promise<Transaction[]> => {
    const response = await axios.get(`${API_URL}/transactions`);
    return response.data;
  },

  createTransaction: async (data: CreateTransactionData): Promise<Transaction> => {
    const response = await axios.post(`${API_URL}/transactions`, data);
    return response.data;
  }
};

export default api;