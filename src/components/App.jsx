import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Text, Dimensions } from 'react-native';
import ChatView from "./ChatView";
import LoyaltyCard from "./LoyaltyCard";
import { setOrderCallback } from "../Order";

const { width, height } = Dimensions.get('window');

export default function App() {
  const [orderCount, setOrderCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showCard, setShowCard] = useState(false);

  // --- FIX: Lift Chat State to App.jsx so it never clears ---
  const [messages, setMessages] = useState([]);
  const [chatText, setChatText] = useState('');

  useEffect(() => {
    setOrderCallback(() => {
      setOrderCount(prev => (prev < 10 ? prev + 1 : 0));
      // The order count increases, but because messages are stored here,
      // the ChatView won't lose them when it re-renders.
    });
  }, []);

  const Overlay = ({ visible, onClose, children, title }) => (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}><Text>✕</Text></TouchableOpacity>
          </View>
          <View style={{ flex: 1 }}>{children}</View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <Text style={styles.bgTitle}>Maneet Hortons</Text>
        <Text style={styles.bgSub}>Loyalty Stamps: {orderCount}</Text>
        <LoyaltyCard ordersCompleted={orderCount} />
      </View>

      {/* --- FIX: Pass state and setters into ChatView --- */}
      <Overlay visible={showChat} onClose={() => setShowChat(false)} title="Order Chat">
        <ChatView 
          messages={messages} 
          setMessages={setMessages} 
          text={chatText} 
          setText={setChatText} 
        />
      </Overlay>

      <Overlay visible={showCard} onClose={() => setShowCard(false)} title="Loyalty Card">
        <LoyaltyCard ordersCompleted={orderCount} />
      </Overlay>

      <View style={styles.fabContainer}>
        {isMenuOpen && (
          <View style={styles.menuItems}>
            <TouchableOpacity style={styles.subFab} onPress={() => { setShowCard(true); setIsMenuOpen(false); }}>
              <Text style={styles.subFabText}>Card</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.subFab} onPress={() => { setShowChat(true); setIsMenuOpen(false); }}>
              <Text style={styles.subFabText}>Chat</Text>
            </TouchableOpacity>
          </View>
        )}
        <TouchableOpacity style={styles.mainFab} onPress={() => setIsMenuOpen(!isMenuOpen)}>
          <Text style={styles.mainFabText}>{isMenuOpen ? "✕" : "Menu"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', width: width, height: height },
  mainContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  bgTitle: { fontSize: 24, fontWeight: 'bold' },
  bgSub: { fontSize: 16, color: '#666', marginTop: 10 },
  fabContainer: { position: 'absolute', top: 40, right: 20, alignItems: 'center', zIndex: 999, elevation: 10 },
  menuItems: { marginBottom: 15, alignItems: 'center' },
  mainFab: { width: 65, height: 65, borderRadius: 32.5, backgroundColor: '#ff82a5', justifyContent: 'center', alignItems: 'center' },
  mainFabText: { color: '#fff', fontWeight: 'bold' },
  subFab: { width: 55, height: 55, borderRadius: 27.5, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginBottom: 10, borderWidth: 1, borderColor: '#ff82a5' },
  subFabText: { color: '#ff82a5', fontSize: 12, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', height: '85%', borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee' },
  modalTitle: { fontWeight: 'bold', fontSize: 18 },
  closeBtn: { padding: 5 }
});
