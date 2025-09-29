import { FlatList, View, StyleSheet } from 'react-native';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import { Text } from 'react-native';

const styles = StyleSheet.create({
  separator: {
    height: 10,
    backgroundColor: '#e1e4e8',
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

// Listaa repositoriot käyttäen FlatList-komponenttia
const RepositoryList = () => {
  const { repositories, loading, refetch } = useRepositories();

  if (loading) return <Text>Loading...</Text>;
  //console.log(repositories);

  const repositoryNodes = repositories?.edges?.map(edge => edge.node) || [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <RepositoryItem repository={item} />}
      keyExtractor={(item, index) => item.id || item.name || index.toString()}
    />
  );
};

export default RepositoryList;