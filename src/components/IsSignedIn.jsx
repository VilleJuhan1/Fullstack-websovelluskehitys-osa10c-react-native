import { useQuery } from '@apollo/client';
import { ME } from '../graphql/queries';

// ME-query, jolla tarkistetaan onko käyttäjä kirjautunut sisään eli onko access token tallennettuna
const IsSignedIn = ({ children, fallback = null }) => {
  const { data, loading, error } = useQuery(ME, {
    fetchPolicy: 'cache-and-network',
  });

  if (loading) {
    return fallback; // Palauta null, kunnes haku on valmis
  }

  if (error) {
    console.log('Error checking authentication:', error);
    return fallback; // Palauta null virheen sattuessa
  }

  // Jos ME-query palauttaa käyttäjätiedot, käyttäjä on kirjautunut sisään
  const isSignedIn = data?.me !== null;

  return isSignedIn ? children : fallback;
};

export default IsSignedIn;