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
import { 
  Info, 
  Menu, 
  Heart, 
  Globe, 
  Shield, 
  Zap,
  ExternalLink,
  Github,
  Twitter
} from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

export default function AboutScreen() {
  const { settings } = useSettings();
  const navigation = useNavigation();

  const teamMembers = [
    {
      name: 'Development Team',
      role: 'AI & Mobile Development',
      description: 'Building the future of Kurdish AI assistance',
    },
    {
      name: 'Language Experts',
      role: 'Kurdish & Arabic Linguistics',
      description: 'Ensuring accurate multilingual support',
    },
    {
      name: 'Islamic Scholars',
      role: 'Religious Guidance',
      description: 'Providing authentic Islamic knowledge',
    },
  ];

  const links = [
    {
      icon: Globe,
      title: 'Website',
      url: 'https://flkrd.com',
    },
    {
      icon: Github,
      title: 'GitHub',
      url: 'https://github.com/flkrd',
    },
    {
      icon: Twitter,
      title: 'Twitter',
      url: 'https://twitter.com/flkrd',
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
            <Info size={24} color="#5856D6" strokeWidth={2} />
            <Text style={styles.title}>About FLKRD AI</Text>
          </View>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* App Info */}
        <BlurView 
          intensity={Platform.OS === 'ios' ? 80 : 60} 
          tint={settings.theme === 'dark' ? 'dark' : 'light'} 
          style={styles.appInfoContainer}
        >
          <View style={styles.logoContainer}>
            <View style={styles.appLogo}>
              <Zap size={32} color="#007AFF" strokeWidth={2.5} />
            </View>
            <Text style={styles.appName}>FLKRD AI V7</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>
          
          <Text style={styles.appDescription}>
            FLKRD AI is an intelligent multilingual assistant designed specifically for the Kurdish 
            and Arabic-speaking communities. Our mission is to provide accessible, culturally-aware 
            AI assistance that respects Islamic values and promotes Kurdish language preservation.
          </Text>
        </BlurView>

        {/* Mission */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <BlurView 
            intensity={Platform.OS === 'ios' ? 80 : 60} 
            tint={settings.theme === 'dark' ? 'dark' : 'light'} 
            style={styles.missionContainer}
          >
            <Heart size={24} color="#FF3B30" strokeWidth={2} />
            <Text style={styles.missionText}>
              To bridge the digital divide by providing advanced AI technology in Kurdish and Arabic, 
              while maintaining the highest standards of Islamic ethics and cultural sensitivity.
            </Text>
          </BlurView>
        </View>

        {/* Team */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Team</Text>
          
          {teamMembers.map((member, index) => (
            <BlurView 
              key={index}
              intensity={Platform.OS === 'ios' ? 80 : 60} 
              tint={settings.theme === 'dark' ? 'dark' : 'light'} 
              style={styles.teamItem}
            >
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberRole}>{member.role}</Text>
              <Text style={styles.memberDescription}>{member.description}</Text>
            </BlurView>
          ))}
        </View>

        {/* Links */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connect With Us</Text>
          
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <TouchableOpacity 
                key={index}
                onPress={() => Linking.openURL(link.url)}
              >
                <BlurView 
                  intensity={Platform.OS === 'ios' ? 80 : 60} 
                  tint={settings.theme === 'dark' ? 'dark' : 'light'} 
                  style={styles.linkItem}
                >
                  <View style={styles.linkIcon}>
                    <Icon size={20} color="#007AFF" strokeWidth={2} />
                  </View>
                  
                  <Text style={styles.linkTitle}>{link.title}</Text>
                  
                  <ExternalLink size={16} color="#8E8E93" strokeWidth={2} />
                </BlurView>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Legal */}
        <BlurView 
          intensity={Platform.OS === 'ios' ? 80 : 60} 
          tint={settings.theme === 'dark' ? 'dark' : 'light'} 
          style={styles.legalContainer}
        >
          <View style={styles.legalHeader}>
            <Shield size={20} color="#34C759" strokeWidth={2} />
            <Text style={styles.legalTitle}>Privacy & Security</Text>
          </View>
          
          <Text style={styles.legalText}>
            Your privacy is our priority. We use industry-standard encryption and never share 
            your personal data with third parties. All conversations are processed securely 
            and can be deleted at any time.
          </Text>
          
          <View style={styles.legalLinks}>
            <TouchableOpacity style={styles.legalLink}>
              <Text style={styles.legalLinkText}>Privacy Policy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.legalLink}>
              <Text style={styles.legalLinkText}>Terms of Service</Text>
            </TouchableOpacity>
          </View>
        </BlurView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ for the Kurdish and Arabic communities
          </Text>
          <Text style={styles.copyright}>
            © 2025 FLKRD AI. All rights reserved.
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
  appInfoContainer: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  appLogo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: '#8E8E93',
  },
  appDescription: {
    fontSize: 16,
    color: '#1C1C1E',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  missionContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  missionText: {
    fontSize: 16,
    color: '#1C1C1E',
    lineHeight: 24,
    marginLeft: 16,
    flex: 1,
  },
  teamItem: {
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
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  memberRole: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    marginBottom: 8,
  },
  memberDescription: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
  linkItem: {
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
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    flex: 1,
  },
  legalContainer: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  legalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  legalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginLeft: 8,
  },
  legalText: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
    marginBottom: 16,
  },
  legalLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legalLink: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  legalLinkText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#1C1C1E',
    textAlign: 'center',
    marginBottom: 8,
  },
  copyright: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
});