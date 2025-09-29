import { useQuery } from '@apollo/client';
import { ME } from '../graphql/queries';

const IsSignedIn = ({ children, fallback = null }) => {
  const { data, loading, error } = useQuery(ME, {
    fetchPolicy: 'cache-and-network', // Always check with server
  });

  if (loading) {
    return fallback; // Show fallback while loading
  }

  if (error) {
    console.log('Error checking authentication:', error);
    return fallback; // Treat error as not signed in
  }

  // If me query returns null, user is not signed in
  const isSignedIn = data?.me !== null;

  return isSignedIn ? children : fallback;
};

export default IsSignedIn;