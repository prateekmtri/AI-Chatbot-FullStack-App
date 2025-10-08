import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar, Modal, View, TouchableWithoutFeedback } from 'react-native';
import ChatScreen from './src/screens/ChatScreen';
import AuthModal from './src/components/AuthModal';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthModalVisible, setAuthModalVisible] = useState(false);

  const handleLoginPress = () => setAuthModalVisible(true);
  const handleLogout = () => setIsLoggedIn(false);
  const handleCloseModal = () => setAuthModalVisible(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setAuthModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ChatScreen
        isLoggedIn={isLoggedIn}
        onLoginPress={handleLoginPress}
        onLogout={handleLogout}
      />
      
      <Modal
        animationType="slide"
        transparent={true}
        visible={isAuthModalVisible}
        onRequestClose={handleCloseModal}
      >
        <TouchableWithoutFeedback onPress={handleCloseModal}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <AuthModal
                  onLoginSuccess={handleLoginSuccess}
                  onClose={handleCloseModal}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0, 0, 0, 0.6)' },
  modalContainer: { width: '100%' },
});

export default App;
