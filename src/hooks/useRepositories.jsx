import { useQuery } from '@apollo/client';
import { GET_REPOSITORIES } from '../graphql/queries';

// Koukku, joka hakee repositoriotiedot GraphQL:n kautta
const useRepositories = () => {
  const { data, loading, refetch } = useQuery(GET_REPOSITORIES, {
    fetchPolicy: 'cache-and-network',
  });

  return {
    repositories: data?.repositories,
    loading,
    refetch,
  };
};

export default useRepositories;
