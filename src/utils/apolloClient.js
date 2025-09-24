import { ApolloClient, InMemoryCache } from '@apollo/client';

const createApolloClient = ({url}) => {
  console.log('createApolloClient called with url:', url);
  const apolloUri = url || 'http://localhost:4000/graphql';
  
  return new ApolloClient({
    uri: apolloUri,
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;