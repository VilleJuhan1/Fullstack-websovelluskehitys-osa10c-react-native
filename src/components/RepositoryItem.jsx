import { View, Image, StyleSheet } from 'react-native';
import Text from './Text';

// Yksittäisen repositorion tyyli, joka pitäisi refaktoroida muualle
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: 'white',
  },
  avatar: {
    width: 50,
    height: 50,
    marginRight: 15,
    borderRadius: 5,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  language: {
    alignSelf: 'flex-start',
    backgroundColor: '#0366d6',
    color: 'white',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    gap: 25,
  },
  statItem: {
    alignItems: 'flex-start',
    marginRight: 24,
  },
});

// Yksittäisen repositorion renderöivä komponentti
const RepositoryItem = ({ repository }) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: repository.ownerAvatarUrl }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text fontSize="subheading" fontWeight="bold">{repository.fullName}</Text>
        <Text color="textSecondary">{repository.description}</Text>
        <Text style={styles.language}>{repository.language}</Text>
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text fontWeight="bold">{repository.stargazersCount}</Text>
            <Text color="textSecondary">Stars</Text>
          </View>
          <View style={styles.statItem}>
            <Text fontWeight="bold">{repository.forksCount}</Text>
            <Text color="textSecondary">Forks</Text>
          </View>
          <View style={styles.statItem}>
            <Text fontWeight="bold">{repository.reviewCount}</Text>
            <Text color="textSecondary">Reviews</Text>
          </View>
          <View style={styles.statItem}>
            <Text fontWeight="bold">{repository.ratingAverage}</Text>
            <Text color="textSecondary">Rating</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default RepositoryItem;