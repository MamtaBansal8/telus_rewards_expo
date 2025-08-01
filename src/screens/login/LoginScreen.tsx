import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Main: undefined;
  Login: undefined;
};

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Log in to My TELUS</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email or username</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email or username"
              placeholderTextColor="#666"
            />
            <TouchableOpacity>
              <Text style={styles.forgotLink}>Forgot your email/username?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Enter your password"
              placeholderTextColor="#666"
            />
            <TouchableOpacity>
              <Text style={styles.forgotLink}>Forgot your password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => navigation.navigate('Main')}
          >
            <Text style={styles.loginButtonText}>Log in</Text>
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>New to My TELUS? </Text>
            <TouchableOpacity>
              <Text style={styles.registerLink}>Register now →</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  formContainer: {
    margin: 16,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignSelf: 'center',
    width: '90%',
    maxWidth: 400,
  },
  title: {
    fontSize: 32,
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
    color: '#4B286D',
    marginBottom: 32,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: '#2B2C32',
    marginBottom: 8,
    fontWeight: Platform.select({ ios: '400', android: '500' }),
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 4,
    padding: 12,
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B2C32',
  },
  forgotLink: {
    color: '#4B286D',
    fontSize: 14,
    marginTop: 8,
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: '#2B8000',
    borderRadius: 24,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  registerText: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B2C32',
  },
  registerLink: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B8000',
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
  },
  emailLoginContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  emailLoginText: {
    fontSize: Platform.select({ ios: 14, android: 16 }),
    color: '#2B8000',
    fontWeight: Platform.select({ ios: '600', android: 'bold' }),
  },
  secureContainer: {
    alignItems: 'center',
    marginTop: 32,
  },
  secureText: {
    fontSize: Platform.select({ ios: 12, android: 14 }),
    color: '#666666',
  },
});

export default LoginScreen;
