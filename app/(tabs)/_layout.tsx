import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Dimensions } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageCircle, Settings, Heart, Bookmark, Menu, X, History, Star, CircleHelp as HelpCircle, Info, Shield, Zap, Crown } from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

const { width } = Dimensions.get('window');

interface SidebarItemProps {
  icon: React.ComponentType<any>;
  title: string;
  subtitle?: string;
  onPress: () => void;
  isActive?: boolean;
  isPremium?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  onPress, 
  isActive,
  isPremium 
}) => {
  return (
    <TouchableOpacity
      style={[styles.sidebarItem, isActive && styles.sidebarItemActive]}
      onPress={onPress}
    >
      <View style={styles.sidebarItemContent}>
        <View style={[styles.iconContainer, isActive && styles.iconContainerActive]}>
          <Icon 
            size={20} 
            color={isActive ? '#FFFFFF' : '#8E8E93'} 
            strokeWidth={2.5} 
          />
          {isPremium && (
            <View style={styles.premiumBadge}>
              <Crown size={10} color="#FFD700" strokeWidth={2} />
            </View>
          )}
        </View>
        
        <View style={styles.textContainer}>
          <Text style={[styles.itemTitle, isActive && styles.itemTitleActive]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.itemSubtitle, isActive && styles.itemSubtitleActive]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      
      {isActive && <View style={styles.activeIndicator} />}
    </TouchableOpacity>
  );
};

function CustomDrawerContent(props: any) {
  const { settings } = useSettings();
  const [currentRoute, setCurrentRoute] = useState('index');

  const navigationItems = [
    {
      icon: MessageCircle,
      title: 'AI Chat',
      subtitle: 'Smart conversations',
      route: 'index',
    },
    {
      icon: History,
      title: 'Chat History',
      subtitle: 'Previous conversations',
      route: 'history',
    },
    {
      icon: Bookmark,
      title: 'Favorites',
      subtitle: 'Saved messages',
      route: 'favorites',
    },
    {
      icon: Star,
      title: 'Premium Features',
      subtitle: 'Advanced AI capabilities',
      route: 'premium',
      isPremium: true,
    },
  ];

  const utilityItems = [
    {
      icon: Settings,
      title: 'Settings',
      subtitle: 'Preferences & privacy',
      route: 'settings',
    },
    {
      icon: HelpCircle,
      title: 'Help & Support',
      subtitle: 'Get assistance',
      route: 'help',
    },
    {
      icon: Info,
      title: 'About',
      subtitle: 'App information',
      route: 'about',
    },
  ];

  const handleNavigation = (route: string) => {
    setCurrentRoute(route);
    props.navigation.navigate(route);
  };

  return (
    <View style={styles.drawerContainer}>
      <LinearGradient
        colors={getThemeColors(settings.theme)}
        style={styles.drawerGradient}
      />
      
      {/* Header */}
      <BlurView 
        intensity={Platform.OS === 'ios' ? 100 : 80} 
        tint={settings.theme === 'dark' ? 'dark' : 'light'} 
        style={styles.drawerHeader}
      >
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Zap size={24} color="#007AFF" strokeWidth={2.5} />
            </View>
            <View>
              <Text style={styles.appTitle}>FLKRD AI V7</Text>
              <Text style={styles.appSubtitle}>Intelligent Assistant</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            onPress={() => props.navigation.closeDrawer()}
            style={styles.closeButton}
          >
            <X size={20} color="#8E8E93" strokeWidth={2} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>
          <View>
            <Text style={styles.userName}>User</Text>
            <Text style={styles.userStatus}>Free Plan</Text>
          </View>
        </View>
      </BlurView>

      {/* Navigation Items */}
      <View style={styles.navigationSection}>
        <Text style={styles.sectionTitle}>Navigation</Text>
        {navigationItems.map((item) => (
          <SidebarItem
            key={item.route}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            onPress={() => handleNavigation(item.route)}
            isActive={currentRoute === item.route}
            isPremium={item.isPremium}
          />
        ))}
      </View>

      {/* Utility Items */}
      <View style={styles.navigationSection}>
        <Text style={styles.sectionTitle}>More</Text>
        {utilityItems.map((item) => (
          <SidebarItem
            key={item.route}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            onPress={() => handleNavigation(item.route)}
            isActive={currentRoute === item.route}
          />
        ))}
      </View>

      {/* Footer */}
      <View style={styles.drawerFooter}>
        <TouchableOpacity style={styles.upgradeButton}>
          <LinearGradient
            colors={['#007AFF', '#5856D6']}
            style={styles.upgradeGradient}
          >
            <Crown size={16} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.upgradeText}>Upgrade to Pro</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </View>
  );
}

export default function TabLayout() {
  const { settings } = useSettings();
  
  return (
    <Drawer
      drawerContent={CustomDrawerContent}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: width * 0.85,
          backgroundColor: 'transparent',
        },
        drawerType: 'slide',
        overlayColor: 'rgba(0, 0, 0, 0.5)',
        swipeEnabled: true,
        swipeEdgeWidth: 50,
      }}
    >
      <Drawer.Screen name="index" />
      <Drawer.Screen name="favorites" />
      <Drawer.Screen name="settings" />
      <Drawer.Screen name="history" />
      <Drawer.Screen name="premium" />
      <Drawer.Screen name="help" />
      <Drawer.Screen name="about" />
    </Drawer>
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
  drawerContainer: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },
  drawerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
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
  appTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  appSubtitle: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  closeButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(142, 142, 147, 0.15)',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  userStatus: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  navigationSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  sidebarItem: {
    marginBottom: 4,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  sidebarItemActive: {
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
  },
  sidebarItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(142, 142, 147, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  iconContainerActive: {
    backgroundColor: '#007AFF',
  },
  premiumBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  textContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  itemTitleActive: {
    color: '#007AFF',
  },
  itemSubtitle: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  itemSubtitleActive: {
    color: '#007AFF',
    opacity: 0.7,
  },
  activeIndicator: {
    position: 'absolute',
    right: 0,
    top: '50%',
    marginTop: -12,
    width: 4,
    height: 24,
    backgroundColor: '#007AFF',
    borderRadius: 2,
  },
  drawerFooter: {
    paddingHorizontal: 16,
    paddingBottom: 30,
    marginTop: 'auto',
  },
  upgradeButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  upgradeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  upgradeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  versionText: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
});