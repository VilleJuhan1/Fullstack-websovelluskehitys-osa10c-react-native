import { useMutation, useApolloClient } from '@apollo/client';
import { LOGIN } from '../graphql/queries';
//import AuthStorage from '../utils/authStorage';
//import { useContext } from 'react';
//import AuthStorageContext from '../contexts/AuthStorageContext';
import useAuthStorage from '../hooks/useAuthStorage';

export const useSignIn = () => {
  const authStorage = useAuthStorage();
  const client = useApolloClient();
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
      await client.resetStore(); // Clear cached data after login
    }
    
    return { data }; // Return the expected format
  };

  return [signIn, result];
};

export const useSignOut = () => {
  const authStorage = useAuthStorage();
  const client = useApolloClient();

  const signOut = async () => {
    await authStorage.removeAccessToken();
    await client.resetStore(); // Clear cached data after logout
  };

  return signOut;
}
