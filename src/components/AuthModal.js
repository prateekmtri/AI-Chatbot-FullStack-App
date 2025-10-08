import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import Icon from 'react-native-vector-icons/Ionicons';

// Node.js/Express authentication server ka URL
const AUTH_API_URL = 'http://10.0.2.2:5000/api/auth';

const AuthModal = ({ onLoginSuccess, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !name)) {
      Alert.alert('Incomplete Information', 'Please fill all the required fields.');
      return;
    }

    setLoading(true);
    const endpoint = isLogin ? '/login' : '/signup';
    const payload = isLogin ? { email, password } : { name, email, password };

    try {
      const response = await axios.post(`${AUTH_API_URL}${endpoint}`, payload);
      Alert.alert('Success!', response.data.message);
      if (isLogin) {
        onLoginSuccess();
      } else {
        setIsLogin(true);
        Alert.alert('Signup Successful', 'Please log in with your new account.');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'An unknown error occurred.';
      Alert.alert('Authentication Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.modalContent}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Icon name="close-circle" size={30} color="#CBD5E0" />
      </TouchableOpacity>
      <Text style={styles.title}>{isLogin ? 'Welcome Back' : 'Create an Account'}</Text>
      <Text style={styles.subtitle}>
        {isLogin ? 'Log in to continue your session.' : 'Join us to start chatting!'}
      </Text>

      {!isLogin && (
        <View style={styles.inputContainer}>
          <Icon name="person-outline" size={20} color="#A0AEC0" style={styles.inputIcon} />
          <TextInput
            placeholder="Your Name"
            placeholderTextColor="#A0AEC0"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
        </View>
      )}
      <View style={styles.inputContainer}>
        <Icon name="mail-outline" size={20} color="#A0AEC0" style={styles.inputIcon} />
        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#A0AEC0"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>
      <View style={styles.inputContainer}>
        <Icon name="lock-closed-outline" size={20} color="#A0AEC0" style={styles.inputIcon} />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#A0AEC0"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>{isLogin ? 'Log In' : 'Create Account'}</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={styles.toggleText}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Text style={{ fontWeight: 'bold' }}>{isLogin ? 'Sign Up' : 'Log In'}</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    modalContent: { backgroundColor: '#1A202C', padding: 25, borderTopLeftRadius: 20, borderTopRightRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 10 },
    closeButton: { position: 'absolute', top: 15, right: 15 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 8 },
    subtitle: { fontSize: 16, color: '#A0AEC0', textAlign: 'center', marginBottom: 30 },
    inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2D3748', borderRadius: 12, marginBottom: 15, paddingHorizontal: 15 },
    inputIcon: { marginRight: 10 },
    input: { flex: 1, height: 55, color: '#FFFFFF', fontSize: 16 },
    button: { backgroundColor: '#3182CE', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginTop: 10, marginBottom: 20 },
    buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
    toggleText: { color: '#A0AEC0', textAlign: 'center', fontSize: 14 },
});

export default AuthModal;

