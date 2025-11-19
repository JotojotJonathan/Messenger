// screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ProfilePic = require('../assets/Pic.jpeg');

export default function LoginScreen({ navigation, setIsLoggedIn, setCurrentUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const demoUsers = [
    {
      id: 1,
      name: "Jonathan",
      username: "jonathan",
      email: "jonathan@example.com",
      avatar: ProfilePic,
      password: "password123"
    },
    {
      id: 2,
      name: "Smith",
      username: "smith", 
      email: "smith@example.com",
      avatar: require('../assets/Pic1.jpeg'),
      password: "password123"
    },
    {
      id: 3,
      name: "Ryan",
      username: "ryan",
      email: "ryan@example.com",
      avatar: require('../assets/Pic2.jpeg'),
      password: "password123"
    }
  ];

  const handleDemoLogin = async (user) => {
    setIsLoading(true);
    try {
      const { loginUser } = await import('../utils/db');
      const loggedInUser = await loginUser(user.email, user.password);
      setCurrentUser(loggedInUser);
      setIsLoggedIn(true);
    } catch (error) {
      Alert.alert('Login Failed', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // In the handleRegularLogin and handleDemoLogin functions, make sure to load the avatar:
const handleRegularLogin = async () => {
  if (!email || !password) {
    Alert.alert('Oops!', 'Please fill in all fields');
    return;
  }

  setIsLoading(true);
  
  try {
    const { loginUser } = await import('../utils/db');
    const user = await loginUser(email, password);
    
    // Load user avatar if exists
    const userWithAvatar = {
      ...user,
      avatar: user.avatar ? { uri: user.avatar } : null
    };
    
    setCurrentUser(userWithAvatar);
    setIsLoggedIn(true);
  } catch (error) {
    Alert.alert('Login Failed', error.message);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.gradientBackground}
      >
        
        {/* Header Section */}
        <View style={styles.header}>
          <Image source={ProfilePic} style={styles.profileImage} />
          <Text style={styles.welcomeTitle}>Welcome Back</Text>
          
        </View>

        {/* Login Form Section */}
        <View style={styles.formContainer}>
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Login</Text>
            
            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Email or Username"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                returnKeyType="next"
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                returnKeyType="done"
                onSubmitEditing={handleRegularLogin}
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity 
              style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
              onPress={handleRegularLogin}
              disabled={isLoading}
            >
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.buttonGradient}
              >
                {isLoading ? (
                  <Ionicons name="refresh" size={20} color="#fff" />
                ) : (
                  <Text style={styles.loginButtonText}>Sign In</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Demo Users Section */}
            <View style={styles.demoSection}>

              
              <View style={styles.demoUsersGrid}>
                {demoUsers.map((user) => (
                  <TouchableOpacity 
                    key={user.id}
                    style={styles.demoUserCard}
                    onPress={() => handleDemoLogin(user)}
                    disabled={isLoading}
                  >
                    <Image source={user.avatar} style={styles.demoUserAvatar} />
                    <Text style={styles.demoUserName}>{user.username}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Register Link */}
            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 80 : 60,
    paddingBottom: 40,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: 'center',
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: Platform.OS === 'ios' ? 20 : 10,
  },
  formTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#333',
  },
  loginButton: {
    borderRadius: 15,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 25,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  demoSection: {
    marginBottom: 25,
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 5,
  },
  demoSubtitle: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 15,
  },
  demoUsersGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  demoUserCard: {
    alignItems: 'center',
    padding: 10,
  },
  demoUserAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#667eea',
  },
  demoUserName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    color: '#666',
    fontSize: 16,
  },
  registerLink: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: 'bold',
  },
});