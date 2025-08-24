import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';

interface SettingsItemProps {
  title: string;
  subtitle?: string;
  selected?: boolean;
  onPress: () => void;
}

export const SettingsItem: React.FC<SettingsItemProps> = ({
  title,
  subtitle,
  selected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.selectedContainer]}
      onPress={onPress}
    >
      <View style={styles.content}>
        <Text style={[styles.title, selected && styles.selectedTitle]}>
          {title}
        </Text>
        {subtitle && (
          <Text style={[styles.subtitle, selected && styles.selectedSubtitle]}>
            {subtitle}
          </Text>
        )}
      </View>
      
      {selected && (
        <View style={styles.checkContainer}>
          <Check size={18} color="#007AFF" strokeWidth={2.5} />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  selectedContainer: {
    backgroundColor: 'rgba(0, 122, 255, 0.05)',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  selectedTitle: {
    color: '#007AFF',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  selectedSubtitle: {
    color: '#007AFF',
    opacity: 0.7,
  },
  checkContainer: {
    marginLeft: 12,
  },
});