import { useQuery } from '@tanstack/react-query';
import api from '../../lib/axios';

interface UserDTO{
  fullname: string;
  username: string;
}

const fetchUsers = async (): Promise<UserDTO[]> => {
  const response = await api.get('/users/list'); 
  console.log('response: ', response.data)
  return response.data;
};

export const useUsers = () => {
  return useQuery<UserDTO[], Error>({
    queryKey: ['usersList'],  
    queryFn: fetchUsers,  
  });
};