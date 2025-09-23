import { View, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'react-router-native';
import Constants from 'expo-constants';
import AppBarLink from './AppBarLink';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight + 10,
    paddingLeft: 10,
    gap: 15,
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  text: {
    marginRight: 20,
    flexDirection: 'row',
  }
});

const AppBar = () => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <Link to="/" style={styles.text} underlayColor="transparent">
          <AppBarLink>Repositories</AppBarLink>
        </Link>
        <Link to="/signin" style={styles.text} underlayColor="transparent">
          <AppBarLink>Sign In</AppBarLink>
        </Link>
      </ScrollView>
    </View>
  );
};
export default AppBar;