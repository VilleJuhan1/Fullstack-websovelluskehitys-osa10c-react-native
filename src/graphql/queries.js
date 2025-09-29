import { gql } from '@apollo/client';

// GraphQL-kyselyt ja mutaatiot
// Haetaan repositorion tiedot
export const GET_REPOSITORIES = gql`
  query Repositories {
    repositories {
      edges {
        node {
          id
          name
          description
          language
          stargazersCount
          forksCount
          reviewCount
          ratingAverage
          ownerAvatarUrl
        }
      }
    }
  }
`;

// Haetaan access token kirjautumismutaation avulla
export const LOGIN = gql`
  mutation login($username: String!, $password: String!) {
    authenticate(credentials: { username: $username, password: $password }) {
      accessToken
    }
  }
`;

// Haetaan kirjautuneen käyttäjän tiedot tai palautetaan "me": "null" jos ei ole kirjautunut
export const ME = gql`
  query getCurrentUser {
    me {
      id
      username
    }
  }
`;

// other queries...