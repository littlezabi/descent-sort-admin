import { useQuery } from '@tanstack/react-query';
import api from '../../lib/axios';

interface Visitors {
  count: number;
  unique: number;
  total: number;
}

interface AnalyticsData {
  visitors: Visitors;
  products: number;
  categories: number;
  users: number;
  orders: object[];  // Assuming orders is an array; modify as needed
  sells: object[];   // Assuming sells is an array; modify as needed
}

const fetchAnalytics = async (): Promise<AnalyticsData> => {
  const response = await api.get('/analytics'); 
  return response.data?.analytics;
};

export const useAnalytics = () => {
  return useQuery<AnalyticsData, Error>({
    queryKey: ['analytics'],  
    queryFn: fetchAnalytics,  
  });
};
