import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import axios from 'axios';
import Icon from 'react-native-vector-icons/Ionicons';

// FastAPI chatbot server ka URL
const CHATBOT_API_URL = 'http://10.0.2.2:8000/chat';

const ChatScreen = ({ isLoggedIn, onLoginPress, onLogout }) => {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hello! I am your AI Assistant. How can I help you today?', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef(null);

  const sendMessage = async () => {
    if (input.trim() === '' || !isLoggedIn) return;
    const userMessage = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);

    try {
      const response = await axios.post(CHATBOT_API_URL, { question: input });
      const botMessage = { id: Date.now().toString() + 'b', text: response.data.answer, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("API Error:", error);
      const errorMessage = { id: Date.now().toString() + 'e', text: 'Oops! Something went wrong on my end.', sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  const renderMessage = ({ item }) => (
    <View style={[ styles.messageRow, item.sender === 'user' ? styles.userRow : styles.botRow ]}>
        {item.sender === 'bot' && <Image source={{ uri: 'https://placehold.co/40x40/A0AEC0/FFFFFF?text=AI' }} style={styles.avatar} />}
        <View style={[ styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.botBubble ]}>
            <Text style={item.sender === 'user' ? styles.userMessageText : styles.botMessageText}>{item.text}</Text>
        </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Assistant</Text>
        {isLoggedIn ? (
          // ==> YAHAN BADLAV KIYA GAYA HAI: Icon ki jagah button
          <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.loginButton} onPress={onLoginPress}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        ref={flatListRef} data={messages} renderItem={renderMessage} keyExtractor={item => item.id} contentContainerStyle={styles.messageList}
      />
      
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.inputContainer}>
          {!isLoggedIn && (
            <TouchableOpacity style={styles.disabledOverlay} onPress={onLoginPress}>
              <Icon name="lock-closed" size={20} color="#FFFFFF" />
              <Text style={styles.disabledText}>Login to start chatting</Text>
            </TouchableOpacity>
          )}
          <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder={isLoggedIn ? "Ask me anything..." : ""} placeholderTextColor="#A0AEC0" editable={isLoggedIn} />
          <TouchableOpacity style={[styles.sendButton, !isLoggedIn && { backgroundColor: '#4A5568' }]} onPress={sendMessage} disabled={!isLoggedIn}>
            <Icon name="paper-plane" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F7FAFC' },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
    headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A202C' },
    loginButton: { backgroundColor: '#3182CE', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
    loginButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
    // ==> YEH NAYE STYLES HAIN LOGOUT BUTTON KE LIYE
    logoutButton: { backgroundColor: '#E53E3E', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
    logoutButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
    // <==
    messageList: { paddingHorizontal: 10, paddingTop: 10 },
    messageRow: { flexDirection: 'row', marginBottom: 15, alignItems: 'flex-end' },
    userRow: { justifyContent: 'flex-end' },
    botRow: { justifyContent: 'flex-start' },
    avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
    messageBubble: { padding: 15, borderRadius: 20, maxWidth: '75%' },
    userBubble: { backgroundColor: '#3182CE', borderTopRightRadius: 5 },
    botBubble: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 5, borderWidth: 1, borderColor: '#E2E8F0' },
    userMessageText: { color: '#FFFFFF', fontSize: 16 },
    botMessageText: { color: '#1A202C', fontSize: 16 },
    inputContainer: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E8F0' },
    input: { flex: 1, height: 50, backgroundColor: '#EDF2F7', borderRadius: 25, paddingHorizontal: 20, fontSize: 16, color: '#1A202C' },
    sendButton: { marginLeft: 10, width: 50, height: 50, borderRadius: 25, backgroundColor: '#3182CE', justifyContent: 'center', alignItems: 'center' },
    disabledOverlay: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(45, 55, 72, 0.8)', zIndex: 1, margin: 10, borderRadius: 25, justifyContent: 'center', alignItems: 'center', flexDirection: 'row' },
    disabledText: { color: '#FFFFFF', marginLeft: 10, fontWeight: 'bold', fontSize: 16 },
});

export default ChatScreen;
