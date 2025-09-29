import AsyncStorage from '@react-native-async-storage/async-storage';

// Luokka, joka hoitaa autentikointitietojen säilytyksen AsyncStorageen
class AuthStorage {
  constructor(namespace = 'auth') {
    this.namespace = namespace;
  }

  async getAccessToken() {
    const accessToken = await AsyncStorage.getItem('accessToken');
    return accessToken;
  }

  setAccessToken(accessToken) {
    AsyncStorage.setItem('accessToken', accessToken);
    //console.log('Access token stored:', accessToken);
  }

  removeAccessToken() {
    AsyncStorage.removeItem('accessToken');
  }
}

export default AuthStorage;