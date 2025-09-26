import { useMutation } from '@apollo/client';
import { LOGIN } from '../graphql/queries';

import AsyncStorage from '@react-native-async-storage/async-storage';

const useSignIn = () => {
  const [login, result] = useMutation(LOGIN, {
    onError: (error) => {
      console.log('Login error:', error);
    }
  });

  const signIn = async ({ username, password }) => {
    const { data } = await login({ variables: { username, password } });
    
    if (data?.login?.accessToken) {
      // Store the token for future use
      await AsyncStorage.setItem('accessToken', data.login.accessToken);
    }
    
    return { data }; // Return the expected format
  };

  return [signIn, result];
};

export default useSignIn;