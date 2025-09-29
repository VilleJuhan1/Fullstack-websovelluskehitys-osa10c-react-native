import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Link } from 'react-router-native';
import Constants from 'expo-constants';
import AppBarLink from './AppBarLink';
import IsSignedIn from './IsSignedIn';
import { useSignOut } from '../hooks/useSignIn';

// Yläpalkin tyyli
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

// Yläpalkki navigointilinkkeineen
const AppBar = () => {
  const signOut = useSignOut();

  const handleSignOut = async () => {
    await signOut(); // resetStore palauttaa etusivulle ilman erillistä navigointia
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <Link to="/" style={styles.text} underlayColor="transparent">
          <AppBarLink>Repositories</AppBarLink>
        </Link>
        
        <IsSignedIn 
          fallback={
            <Link to="/signin" style={styles.text} underlayColor="transparent">
              <AppBarLink>Sign In</AppBarLink>
            </Link>
          }
        >
          <Pressable onPress={handleSignOut} style={styles.text}>
            <AppBarLink>Sign Out</AppBarLink>
          </Pressable>
        </IsSignedIn>
      </ScrollView>
    </View>
  );
};

export default AppBar;