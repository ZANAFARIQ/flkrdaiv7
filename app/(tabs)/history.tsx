import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { History, Menu, Search, Calendar, Trash2, Archive } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSettings } from '@/hooks/useSettings';

interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messageCount: number;
}

export default function HistoryScreen() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');
  const { settings } = useSettings();
  const navigation = useNavigation();

  useEffect(() => {
    loadChatHistory();
  }, []);

  const loadChatHistory = async () => {
    // Mock data for demonstration
    const mockSessions: ChatSession[] = [
      {
        id: '1',
        title: 'Islamic Prayer Times',
        lastMessage: 'Thank you for the prayer schedule information.',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        messageCount: 8,
      },
      {
        id: '2',
        title: 'Kurdish Language Learning',
        lastMessage: 'How do I say "good morning" in Sorani?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        messageCount: 15,
      },
      {
        id: '3',
        title: 'Business Plan Help',
        lastMessage: 'Can you help me write a business proposal?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        messageCount: 23,
      },
    ];
    setSessions(mockSessions);
  };

  const deleteSession = (sessionId: string) => {
    Alert.alert(
      'Delete Chat',
      'Are you sure you want to delete this chat session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setSessions(sessions.filter(s => s.id !== sessionId));
          },
        },
      ]
    );
  };

  const periods = [
    { code: 'all', name: 'All Time' },
    { code: 'today', name: 'Today' },
    { code: 'week', name: 'This Week' },
    { code: 'month', name: 'This Month' },
  ];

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
            <History size={24} color="#8E8E93" strokeWidth={2} />
            <Text style={styles.title}>Chat History</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Search size={20} color="#007AFF" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Period Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.periodContainer}
        >
          {periods.map((period) => (
            <TouchableOpacity
              key={period.code}
              onPress={() => setSelectedPeriod(period.code)}
              style={[
                styles.periodButton,
                selectedPeriod === period.code && styles.periodButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === period.code && styles.periodButtonTextActive,
                ]}
              >
                {period.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </BlurView>

      {/* Chat Sessions */}
      <ScrollView style={styles.sessionsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.sessionsContent}>
          {sessions.map((session) => (
            <BlurView 
              key={session.id}
              intensity={Platform.OS === 'ios' ? 80 : 60} 
              tint={settings.theme === 'dark' ? 'dark' : 'light'} 
              style={styles.sessionItem}
            >
              <TouchableOpacity style={styles.sessionContent}>
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionTitle}>{session.title}</Text>
                  <Text style={styles.sessionLastMessage} numberOfLines={2}>
                    {session.lastMessage}
                  </Text>
                  <View style={styles.sessionMeta}>
                    <Text style={styles.sessionTime}>
                      {session.timestamp.toLocaleDateString()}
                    </Text>
                    <Text style={styles.sessionCount}>
                      {session.messageCount} messages
                    </Text>
                  </View>
                </View>
                
                <View style={styles.sessionActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Archive size={16} color="#8E8E93" strokeWidth={2} />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => deleteSession(session.id)}
                    style={styles.actionButton}
                  >
                    <Trash2 size={16} color="#FF3B30" strokeWidth={2} />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </BlurView>
          ))}
        </View>
      </ScrollView>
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
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
    color: '#1C1C1E',
    marginLeft: 8,
  },
  searchButton: {
    padding: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  periodContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  periodButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  periodButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
  },
  sessionsContainer: {
    flex: 1,
  },
  sessionsContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sessionItem: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  sessionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  sessionLastMessage: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 8,
  },
  sessionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sessionTime: {
    fontSize: 12,
    color: '#8E8E93',
  },
  sessionCount: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  sessionActions: {
    flexDirection: 'row',
    marginLeft: 12,
  },
  actionButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 8,
    borderWidth: 0.5,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
});