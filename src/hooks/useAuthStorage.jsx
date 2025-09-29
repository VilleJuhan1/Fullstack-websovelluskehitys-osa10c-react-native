import { useContext } from 'react';
import AuthStorageContext from '../contexts/AuthStorageContext';

// Koukku, joka palauttaa autentikointitiedot kontekstista
const useAuthStorage = () => {
  return useContext(AuthStorageContext);
};

export default useAuthStorage;