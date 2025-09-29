import Text from './Text';
import { View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import theme from '../theme';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useSignIn } from '../hooks/useSignIn';
import { useNavigate } from 'react-router-native';

// Yksinkertainen validointiskeema kirjautumislomakkeelle
const validationSchema = yup.object().shape({
  username: yup
    .string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters long'),
  password: yup
    .string()
    .required('Password is required'),
});

// Kirjautumislomakkeen tyyli, joka pitäisi refaktoroida muualle
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    padding: 10,
    backgroundColor: 'white',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '100%',
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: 10,
    alignItems: 'center',
    borderRadius: 4,
    width: '100%',
  },
});

// Kirjautumislomake, joka käyttää Formikia ja Yup:ia
const LoginForm = ({ onSubmit }) => {
  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    onSubmit: values => {
      onSubmit(values);
    },
    validationSchema,
  });

  return (
    <View style={{ width: '100%' }}>
      <TextInput
        style={[
          styles.input,
          formik.touched.username && formik.errors.username && { borderColor: 'red' }
        ]}
        placeholder="Username"
        onChangeText={formik.handleChange('username')}
        value={formik.values.username}
      />
      {formik.touched.username && formik.errors.username && (
        <Text style={{ color: 'red' }}>{formik.errors.username}</Text>
      )}
      <TextInput
        style={[
          styles.input,
          formik.touched.password && formik.errors.password && { borderColor: 'red' }
        ]}
        placeholder="Password"
        secureTextEntry
        onChangeText={formik.handleChange('password')}
        value={formik.values.password}
      />
      {formik.touched.password && formik.errors.password && (
        <Text style={{ color: 'red' }}>{formik.errors.password}</Text>
      )}
      <TouchableOpacity style={styles.button} onPress={formik.handleSubmit}>
        <Text style={{ color: 'white' }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const handleLogin = async (values) => {
    const { username, password } = values;

    try {
      const { data } = await signIn({ username, password });
      //console.log('Login data:', data);

      if (data?.authenticate?.accessToken) {
        //console.log('Access token received:', data.authenticate.accessToken);
        navigate('/'); // Navigate to home on successful login
      }
    } catch (e) {
      console.log('Login failed:', e);
    }
  };

  return (
    <View style={styles.container}>
      <LoginForm onSubmit={handleLogin} />
    </View>
  );
};

export default SignIn;