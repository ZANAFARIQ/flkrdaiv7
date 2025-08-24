import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Smile, BookOpen, GraduationCap, Briefcase } from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

const toneOptions = [
  {
    code: 'friendly',
    name: 'دۆستانە',
    icon: Smile,
    color: '#34C759',
    description: 'گەرم و نزیک',
  },
  {
    code: 'scholar',
    name: 'زانا',
    icon: BookOpen,
    color: '#5856D6',
    description: 'زانستی',
  },
  {
    code: 'study',
    name: 'خوێندن',
    icon: GraduationCap,
    color: '#FF9500',
    description: 'فێرکاری',
  },
  {
    code: 'business',
    name: 'کار',
    icon: Briefcase,
    color: '#007AFF',
    description: 'پیشەیی',
  },
];

export const ToneSelector: React.FC = () => {
  const { settings, updateSettings } = useSettings();

  const getToneDisplayName = (code: string) => {
    const names = {
      friendly: { sorani: 'دۆستانە', badini: 'دۆستانە', arabic: 'ودود', english: 'Friendly' },
      scholar: { sorani: 'زانا', badini: 'زانا', arabic: 'عالم', english: 'Scholar' },
      study: { sorani: 'خوێندن', badini: 'خوێندن', arabic: 'دراسة', english: 'Study' },
      business: { sorani: 'کار', badini: 'کار', arabic: 'عمل', english: 'Business' },
    };
    return names[code as keyof typeof names]?.[settings.language] || code;
  };

  const getToneDisplayDescription = (code: string) => {
    const descriptions = {
      friendly: { sorani: 'گەرم', badini: 'گەرم', arabic: 'دافئ', english: 'Warm' },
      scholar: { sorani: 'زانستی', badini: 'زانستی', arabic: 'أكاديمي', english: 'Academic' },
      study: { sorani: 'فێرکاری', badini: 'فێرکاری', arabic: 'تعليمي', english: 'Educational' },
      business: { sorani: 'پیشەیی', badini: 'پیشەیی', arabic: 'مهني', english: 'Professional' },
    };
    return descriptions[code as keyof typeof descriptions]?.[settings.language] || code;
  };
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {toneOptions.map((tone) => {
        const Icon = tone.icon;
        const isSelected = settings.toneMode === tone.code;
        
        return (
          <TouchableOpacity
            key={tone.code}
            onPress={() => updateSettings({ toneMode: tone.code })}
            style={[styles.toneButton, isSelected && styles.toneButtonSelected]}
          >
            <BlurView
              intensity={Platform.OS === 'ios' ? 60 : 40}
              tint={settings.theme === 'dark' ? 'dark' : 'light'}
              style={[styles.blurBackground, isSelected && { backgroundColor: tone.color }]}
            />
            
            <Icon
              size={18}
              color={isSelected ? '#FFFFFF' : tone.color}
              strokeWidth={2.5}
            />
            
            <View style={styles.toneInfo}>
              <Text style={[
                styles.toneName,
                isSelected && styles.toneNameSelected
              ]}>
                {getToneDisplayName(tone.code)}
              </Text>
              <Text style={[
                styles.toneDescription,
                isSelected && styles.toneDescriptionSelected
              ]}>
                {getToneDisplayDescription(tone.code)}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  content: {
    paddingRight: 20,
  },
  toneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  toneButtonSelected: {
    borderColor: 'rgba(255, 255, 255, 0.5)',
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  blurBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
  },
  toneInfo: {
    marginLeft: 8,
  },
  toneName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  toneNameSelected: {
    color: '#FFFFFF',
  },
  toneDescription: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 1,
  },
  toneDescriptionSelected: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
});