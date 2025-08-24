import React from 'react';
import { View, Text, StyleSheet, ReactNode, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSettings } from '@/hooks/useSettings';

interface SettingsSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  title,
  icon,
  children,
}) => {
  const { settings } = useSettings();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {icon}
        <Text style={styles.title}>{title}</Text>
      </View>
      
      <BlurView 
        intensity={Platform.OS === 'ios' ? 80 : 60} 
        tint={settings.theme === 'dark' ? 'dark' : 'light'} 
        style={styles.content}
      >
        {children}
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginLeft: 8,
  },
  content: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
});