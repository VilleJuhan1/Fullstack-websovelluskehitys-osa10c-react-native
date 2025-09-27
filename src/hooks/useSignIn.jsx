import { useMutation } from '@apollo/client';
import { LOGIN } from '../graphql/queries';
//import AuthStorage from '../utils/authStorage';
//import { useContext } from 'react';
//import AuthStorageContext from '../contexts/AuthStorageContext';
import useAuthStorage from '../hooks/useAuthStorage';

const useSignIn = () => {
  const authStorage = useAuthStorage();
  const [login, result] = useMutation(LOGIN, {
    onError: (error) => {
      console.log('Login error:', error);
    }
  });

  const signIn = async ({ username, password }) => {
    const { data } = await login({ variables: { username, password } });
    console.log('Login mutation data:', data);

    if (data?.authenticate?.accessToken) {
      console.log('Storing access token:', data.authenticate.accessToken);
      await authStorage.setAccessToken(data.authenticate.accessToken);
    }
    
    return { data }; // Return the expected format
  };

  return [signIn, result];
};

export default useSignIn;