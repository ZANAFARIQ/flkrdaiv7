import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Send, Mic, Volume2, Sparkles, Zap, Menu } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSettings } from '@/hooks/useSettings';
import { useGeminiAI } from '@/hooks/useGeminiAI';
import { ChatBubble } from '@/components/ChatBubble';
import { ToneSelector } from '@/components/ToneSelector';
import { TypingIndicator } from '@/components/TypingIndicator';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  language?: string;
  tone?: string;
  isStreaming?: boolean;
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [streamingMessage, setStreamingMessage] = useState<string>('');
  const [isAIResponding, setIsAIResponding] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  const { settings } = useSettings();
  const { sendStreamingMessage, isLoading, isStreaming } = useGeminiAI();
  const navigation = useNavigation();

  useEffect(() => {
    // Pulse animation for AI indicator
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    
    if (isAIResponding) {
      pulse.start();
    } else {
      pulse.stop();
      pulseAnim.setValue(1);
    }
    
    return () => pulse.stop();
  }, [isAIResponding]);

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    // Auto-scroll when streaming
    if (isAIResponding || streamingMessage) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [streamingMessage, isAIResponding]);

  const loadMessages = async () => {
    try {
      const stored = await AsyncStorage.getItem('chat_messages');
      if (stored) {
        const parsed = JSON.parse(stored);
        setMessages(parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        })));
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const saveMessages = async (newMessages: Message[]) => {
    try {
      await AsyncStorage.setItem('chat_messages', JSON.stringify(newMessages));
    } catch (error) {
      console.error('Error saving messages:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
      language: settings.language,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputText('');
    setIsAIResponding(true);
    setStreamingMessage('');

    try {
      await sendStreamingMessage(inputText, settings, {
        onToken: (token: string) => {
          setStreamingMessage(token);
        },
        onComplete: async (fullResponse: string) => {
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: fullResponse,
            isUser: false,
            timestamp: new Date(),
            tone: settings.toneMode,
          };

          const finalMessages = [...newMessages, aiMessage];
          setMessages(finalMessages);
          setStreamingMessage('');
          await saveMessages(finalMessages);
        },
        onError: (error: Error) => {
          Alert.alert('Error', error.message);
          setStreamingMessage('');
        },
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to get AI response. Please try again.');
      console.error('AI Error:', error);
      setStreamingMessage('');
    } finally {
      setIsAIResponding(false);
    }
  };

  const handleVoiceInput = () => {
    if (Platform.OS === 'web') {
      Alert.alert('Voice Input', 'Voice input is not available on web platform');
      return;
    }
    // Voice input implementation would go here for native platforms
    setIsRecording(!isRecording);
  };

  const clearChat = async () => {
    Alert.alert(
      'Clear Chat',
      'Are you sure you want to clear all messages?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            setMessages([]);
            await AsyncStorage.removeItem('chat_messages');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={getThemeColors(settings.theme)}
        style={styles.backgroundGradient}
      />
      
      {/* Header */}
      <BlurView 
        intensity={Platform.OS === 'ios' ? 100 : 80} 
        tint={settings.theme === 'dark' ? 'dark' : 'light'} 
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <TouchableOpacity 
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
              style={styles.menuButton}
            >
              <Menu size={24} color="#007AFF" strokeWidth={2.5} />
            </TouchableOpacity>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <Zap size={24} color={isAIResponding ? "#FF9500" : "#007AFF"} strokeWidth={2.5} />
            </Animated.View>
            <Text style={styles.title}>FLKRD AI V7</Text>
            {isAIResponding && <Text style={styles.aiStatus}>● Thinking...</Text>}
          </View>
          <TouchableOpacity onPress={clearChat} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>
        <ToneSelector />
      </BlurView>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.length === 0 && (
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeTitle}>
              {getWelcomeText(settings.language)}
            </Text>
            <Text style={styles.welcomeSubtitle}>
              {getWelcomeSubtitle(settings.language)}
            </Text>
          </View>
        )}
        
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        
        {streamingMessage && (
          <ChatBubble 
            message={{
              id: 'streaming',
              text: streamingMessage,
              isUser: false,
              timestamp: new Date(),
              tone: settings.toneMode,
              isStreaming: true,
            }} 
          />
        )}
        
        {isAIResponding && !streamingMessage && <TypingIndicator />}
      </ScrollView>

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <BlurView 
          intensity={Platform.OS === 'ios' ? 100 : 80} 
          tint={settings.theme === 'dark' ? 'dark' : 'light'} 
          style={styles.inputContainer}
        >
          <View style={styles.inputRow}>
            <TouchableOpacity
              onPress={handleVoiceInput}
              style={[styles.voiceButton, isRecording && styles.voiceButtonActive]}
            >
              <Mic 
                size={20} 
                color={isRecording ? '#FF3B30' : '#007AFF'} 
                strokeWidth={2} 
              />
            </TouchableOpacity>
            
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder={getInputPlaceholder(settings.language)}
              placeholderTextColor="#8E8E93"
              multiline
              maxLength={1000}
            />
            
            <TouchableOpacity
              onPress={handleSendMessage}
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              disabled={!inputText.trim() || isLoading || isAIResponding}
            >
              <Send size={20} color="#FFFFFF" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </BlurView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getThemeColors = (theme: string) => {
  switch (theme) {
    case 'dark':
      return ['#000000', '#1C1C1E', '#2C2C2E'];
    case 'islamic':
      return ['#0F0F23', '#1A1A3A', '#2D2D5F'];
    case 'liquid':
      return ['#E8F4FD', '#F0F9FF', '#FAFCFF'];
    default:
      return ['#FAFCFF', '#F0F9FF', '#E8F4FD'];
  }
};

const getWelcomeText = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'بەخێربێن بۆ FLKRD AI V7';
    case 'badini':
      return 'بەخێربێن بۆ FLKRD AI V7';
    case 'arabic':
      return 'أهلاً بك في FLKRD AI V7';
    default:
      return 'Welcome to FLKRD AI V7';
  }
};

const getWelcomeSubtitle = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'یاریدەدەری زیرەکی دەستکرد بۆ پرسیارەکانت';
    case 'badini':
      return 'یاریدەدەری زیرەکی دەستکرد بۆ پرسیارەکانت';
    case 'arabic':
      return 'مساعد ذكي لجميع استفساراتك';
    default:
      return 'Your intelligent assistant for all questions';
  }
};

const getInputPlaceholder = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'پرسیارەکەت بنووسە...';
    case 'badini':
      return 'پرسیارەکەت بنووسە...';
    case 'arabic':
      return 'اكتب سؤالك هنا...';
    default:
      return 'Ask me anything...';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#007AFF',
    marginLeft: 8,
  },
  aiStatus: {
    fontSize: 12,
    color: '#FF9500',
    fontWeight: '600',
    marginLeft: 8,
    opacity: 0.8,
  },
  clearButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 59, 48, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.2)',
  },
  clearButtonText: {
    color: '#FF3B30',
    fontSize: 13,
    fontWeight: '600',
  },
  messagesContainer: {
    flex: 1,
    paddingTop: 8,
  },
  messagesContent: {
    padding: 20,
    paddingBottom: 120,
  },
  welcomeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1C1C1E',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  voiceButtonActive: {
    backgroundColor: 'rgba(255, 59, 48, 0.25)',
    borderColor: 'rgba(255, 59, 48, 0.3)',
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    fontSize: 16,
    color: '#1C1C1E',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  sendButtonDisabled: {
    backgroundColor: '#8E8E93',
    opacity: 0.5,
    shadowOpacity: 0,
  },
});