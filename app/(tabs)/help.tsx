import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { CircleHelp as HelpCircle, Menu, MessageCircle, Mail, ExternalLink, Book, Video, Users } from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

export default function HelpScreen() {
  const { settings } = useSettings();
  const navigation = useNavigation();

  const helpSections = [
    {
      icon: Book,
      title: 'Getting Started',
      description: 'Learn the basics of using FLKRD AI',
      action: () => {},
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Watch step-by-step guides',
      action: () => {},
    },
    {
      icon: MessageCircle,
      title: 'Live Chat Support',
      description: 'Chat with our support team',
      action: () => {},
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us your questions',
      action: () => Linking.openURL('mailto:support@flkrd.com'),
    },
    {
      icon: Users,
      title: 'Community Forum',
      description: 'Connect with other users',
      action: () => {},
    },
  ];

  const faqItems = [
    {
      question: 'How do I change the language?',
      answer: 'Go to Settings > Language and select your preferred language.',
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, all conversations are encrypted and stored securely.',
    },
    {
      question: 'Can I use FLKRD AI offline?',
      answer: 'Currently, an internet connection is required for AI responses.',
    },
    {
      question: 'How do I upgrade to Premium?',
      answer: 'Visit the Premium section in the sidebar to see available plans.',
    },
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
          <TouchableOpacity 
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            style={styles.menuButton}
          >
            <Menu size={24} color="#007AFF" strokeWidth={2.5} />
          </TouchableOpacity>
          
          <View style={styles.titleContainer}>
            <HelpCircle size={24} color="#34C759" strokeWidth={2} />
            <Text style={styles.title}>Help & Support</Text>
          </View>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Help Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How can we help?</Text>
          
          {helpSections.map((item, index) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity key={index} onPress={item.action}>
                <BlurView 
                  intensity={Platform.OS === 'ios' ? 80 : 60} 
                  tint={settings.theme === 'dark' ? 'dark' : 'light'} 
                  style={styles.helpItem}
                >
                  <View style={styles.helpIcon}>
                    <Icon size={20} color="#007AFF" strokeWidth={2} />
                  </View>
                  
                  <View style={styles.helpContent}>
                    <Text style={styles.helpTitle}>{item.title}</Text>
                    <Text style={styles.helpDescription}>{item.description}</Text>
                  </View>
                  
                  <ExternalLink size={16} color="#8E8E93" strokeWidth={2} />
                </BlurView>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* FAQ */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          
          {faqItems.map((faq, index) => (
            <BlurView 
              key={index}
              intensity={Platform.OS === 'ios' ? 80 : 60} 
              tint={settings.theme === 'dark' ? 'dark' : 'light'} 
              style={styles.faqItem}
            >
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </BlurView>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Still need help? Contact our support team at support@flkrd.com
          </Text>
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
    alignItems: 'center',
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1C1C1E',
    marginLeft: 8,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  helpIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  helpContent: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  helpDescription: {
    fontSize: 14,
    color: '#8E8E93',
  },
  faqItem: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
  },
});