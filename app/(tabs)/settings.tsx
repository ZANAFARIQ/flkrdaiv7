import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Settings as SettingsIcon,
  Globe,
  Palette,
  Shield,
  BookOpen,
  Type,
  Volume2,
  Trash2,
  Menu,
  Zap,
  Brain,
} from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';
import { SettingsSection } from '@/components/SettingsSection';
import { SettingsItem } from '@/components/SettingsItem';

export default function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  const navigation = useNavigation();

  const handleLanguageChange = (language: string) => {
    updateSettings({ language });
  };

  const handleThemeChange = (theme: string) => {
    updateSettings({ theme });
  };

  const handleToneModeChange = (toneMode: string) => {
    updateSettings({ toneMode });
  };

  const handleAIModelChange = (aiModel: string) => {
    updateSettings({ aiModel });
  };

  const clearAllData = () => {
    Alert.alert(
      getAlertTitle('clearData', settings.language),
      getAlertMessage('clearData', settings.language),
      [
        { text: getAlertButton('cancel', settings.language), style: 'cancel' },
        {
          text: getAlertButton('delete', settings.language),
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              getAlertTitle('success', settings.language), 
              getAlertMessage('success', settings.language)
            );
          },
        },
      ]
    );
  };

  const languages = [
    { code: 'english', name: 'English', nativeName: 'English' },
    { code: 'sorani', name: 'Kurdish Sorani', nativeName: 'کوردی سۆرانی' },
    { code: 'badini', name: 'Kurdish Badini', nativeName: 'کوردی بادینی' },
    { code: 'arabic', name: 'Arabic', nativeName: 'العربية' },
  ];

  const themes = [
    { code: 'light', name: getThemeName('light', settings.language), description: getThemeDescription('light', settings.language) },
    { code: 'dark', name: getThemeName('dark', settings.language), description: getThemeDescription('dark', settings.language) },
    { code: 'islamic', name: getThemeName('islamic', settings.language), description: getThemeDescription('islamic', settings.language) },
    { code: 'liquid', name: getThemeName('liquid', settings.language), description: getThemeDescription('liquid', settings.language) },
  ];

  const toneModes = [
    { code: 'friendly', name: getToneName('friendly', settings.language), description: getToneDescription('friendly', settings.language) },
    { code: 'scholar', name: getToneName('scholar', settings.language), description: getToneDescription('scholar', settings.language) },
    { code: 'study', name: getToneName('study', settings.language), description: getToneDescription('study', settings.language) },
    { code: 'business', name: getToneName('business', settings.language), description: getToneDescription('business', settings.language) },
  ];

  const aiModels = [
    { 
      code: 'flkrd-basic', 
      name: 'FLKRD Basic', 
      description: getAIModelDescription('basic', settings.language),
      icon: Zap,
      color: '#34C759'
    },
    { 
      code: 'flkrd-advanced', 
      name: 'FLKRD Advanced', 
      description: getAIModelDescription('advanced', settings.language),
      icon: Brain,
      color: '#5856D6'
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
          <View style={styles.titleContainer}>
            <TouchableOpacity 
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
              style={styles.menuButton}
            >
              <Menu size={24} color="#007AFF" strokeWidth={2.5} />
            </TouchableOpacity>
            <SettingsIcon size={24} color="#8E8E93" strokeWidth={2} />
            <Text style={styles.title}>
              {getSettingsTitle(settings.language)}
            </Text>
          </View>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* AI Model Settings */}
        <SettingsSection
          title={getSectionTitle('aiModel', settings.language)}
          icon={<Brain size={20} color="#5856D6" strokeWidth={2} />}
        >
          {aiModels.map((model) => {
            const Icon = model.icon;
            return (
              <View key={model.code} style={styles.aiModelItem}>
                <View style={styles.aiModelContent}>
                  <View style={[styles.aiModelIcon, { backgroundColor: `${model.color}15` }]}>
                    <Icon size={18} color={model.color} strokeWidth={2} />
                  </View>
                  <View style={styles.aiModelInfo}>
                    <Text style={styles.aiModelName}>{model.name}</Text>
                    <Text style={styles.aiModelDescription}>{model.description}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => handleAIModelChange(model.code)}
                  style={[
                    styles.selectModelButton,
                    settings.aiModel === model.code && styles.selectModelButtonActive
                  ]}
                >
                  <Text style={[
                    styles.selectModelText,
                    settings.aiModel === model.code && styles.selectModelTextActive
                  ]}>
                    {settings.aiModel === model.code 
                      ? getButtonText('selected', settings.language)
                      : getButtonText('select', settings.language)
                    }
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </SettingsSection>

        {/* Language Settings */}
        <SettingsSection
          title={getSectionTitle('language', settings.language)}
          icon={<Globe size={20} color="#007AFF" strokeWidth={2} />}
        >
          <View>
            {languages.map((lang) => (
              <SettingsItem
                key={lang.code}
                title={lang.nativeName}
                subtitle={lang.name}
                selected={settings.language === lang.code}
                onPress={() => handleLanguageChange(lang.code)}
              />
            ))}
          </View>
        </SettingsSection>

        {/* Theme Settings */}
        <SettingsSection
          title={getSectionTitle('theme', settings.language)}
          icon={<Palette size={20} color="#FF9500" strokeWidth={2} />}
        >
          <View>
            {themes.map((theme) => (
              <SettingsItem
                key={theme.code}
                title={theme.name}
                subtitle={theme.description}
                selected={settings.theme === theme.code}
                onPress={() => handleThemeChange(theme.code)}
              />
            ))}
          </View>
        </SettingsSection>

        {/* Tone Mode Settings */}
        <SettingsSection
          title={getSectionTitle('toneMode', settings.language)}
          icon={<Volume2 size={20} color="#34C759" strokeWidth={2} />}
        >
          <View>
            {toneModes.map((mode) => (
              <SettingsItem
                key={mode.code}
                title={mode.name}
                subtitle={mode.description}
                selected={settings.toneMode === mode.code}
                onPress={() => handleToneModeChange(mode.code)}
              />
            ))}
          </View>
        </SettingsSection>

        {/* Privacy Settings */}
        <SettingsSection
          title={getSectionTitle('privacy', settings.language)}
          icon={<Shield size={20} color="#5856D6" strokeWidth={2} />}
        >
          <View>
            <View style={styles.switchItem}>
              <View style={styles.switchInfo}>
                <Text style={styles.switchTitle}>
                  {getPrivacySettingTitle('familyMode', settings.language)}
                </Text>
                <Text style={styles.switchSubtitle}>
                  {getPrivacySettingDescription('familyMode', settings.language)}
                </Text>
              </View>
              <Switch
                value={settings.familyMode}
                onValueChange={(familyMode) => updateSettings({ familyMode })}
                trackColor={{ false: '#E5E5EA', true: '#34C759' }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.switchItem}>
              <View style={styles.switchInfo}>
                <Text style={styles.switchTitle}>
                  {getPrivacySettingTitle('showReferences', settings.language)}
                </Text>
                <Text style={styles.switchSubtitle}>
                  {getPrivacySettingDescription('showReferences', settings.language)}
                </Text>
              </View>
              <Switch
                value={settings.showReferences}
                onValueChange={(showReferences) => updateSettings({ showReferences })}
                trackColor={{ false: '#E5E5EA', true: '#34C759' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </SettingsSection>

        {/* Font Settings */}
        <SettingsSection
          title={getSectionTitle('font', settings.language)}
          icon={<Type size={20} color="#FF3B30" strokeWidth={2} />}
        >
          <View style={styles.fontSlider}>
            <Text style={styles.fontLabel}>
              {getFontSizeLabel(settings.language)}: {settings.fontSize}
            </Text>
            <View style={styles.fontSizeButtons}>
              {[14, 16, 18, 20, 22].map((size) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => updateSettings({ fontSize: size })}
                  style={[
                    styles.fontSizeButton,
                    settings.fontSize === size && styles.fontSizeButtonActive
                  ]}
                >
                  <Text style={[
                    styles.fontSizeButtonText,
                    settings.fontSize === size && styles.fontSizeButtonTextActive
                  ]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </SettingsSection>

        {/* Data Management */}
        <SettingsSection
          title={getSectionTitle('data', settings.language)}
          icon={<Trash2 size={20} color="#FF3B30" strokeWidth={2} />}
        >
          <TouchableOpacity onPress={clearAllData} style={styles.dangerButton}>
            <Text style={styles.dangerButtonText}>
              {getDataManagementText('clearAll', settings.language)}
            </Text>
          </TouchableOpacity>
        </SettingsSection>

        <View style={styles.footer}>
          <Text style={styles.version}>FLKRD AI V7 - {getVersionText(settings.language)} 1.0.0</Text>
          <Text style={styles.copyright}>
            {getCopyrightText(settings.language)}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Translation functions
const getSettingsTitle = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'ڕێکخستنەکان';
    case 'badini':
      return 'ڕێکخستنەکان';
    case 'arabic':
      return 'الإعدادات';
    default:
      return 'Settings';
  }
};

const getSectionTitle = (section: string, language: string) => {
  const translations = {
    aiModel: { 
      sorani: 'مۆدێلی زیرەکی دەستکرد', 
      badini: 'مۆدێلی زیرەکی دەستکرد', 
      arabic: 'نموذج الذكاء الاصطناعي', 
      english: 'AI Model' 
    },
    language: { 
      sorani: 'زمان', 
      badini: 'زمان', 
      arabic: 'اللغة', 
      english: 'Language' 
    },
    theme: { 
      sorani: 'ڕووکار', 
      badini: 'ڕووکار', 
      arabic: 'المظهر', 
      english: 'Theme' 
    },
    toneMode: { 
      sorani: 'شێوازی قسەکردن', 
      badini: 'شێوازی قسەکردن', 
      arabic: 'نبرة الصوت', 
      english: 'Tone Mode' 
    },
    privacy: { 
      sorani: 'نهێنی', 
      badini: 'نهێنی', 
      arabic: 'الخصوصية', 
      english: 'Privacy' 
    },
    font: { 
      sorani: 'نووسین', 
      badini: 'نووسین', 
      arabic: 'الخط', 
      english: 'Font' 
    },
    data: { 
      sorani: 'زانیارییەکان', 
      badini: 'زانیارییەکان', 
      arabic: 'البيانات', 
      english: 'Data' 
    },
  };
  
  return translations[section as keyof typeof translations]?.[language] || section;
};

const getThemeName = (theme: string, language: string) => {
  const translations = {
    light: { sorani: 'ڕووناک', badini: 'ڕووناک', arabic: 'فاتح', english: 'Light' },
    dark: { sorani: 'تاریک', badini: 'تاریک', arabic: 'داكن', english: 'Dark' },
    islamic: { sorani: 'ئاسمانی ئیسلامی', badini: 'ئاسمانی ئیسلامی', arabic: 'السماء الإسلامية', english: 'Islamic Night Sky' },
    liquid: { sorani: 'شووشەی شل', badini: 'شووشەی شل', arabic: 'الزجاج السائل', english: 'Liquid Glass' },
  };
  
  return translations[theme as keyof typeof translations]?.[language] || theme;
};

const getThemeDescription = (theme: string, language: string) => {
  const translations = {
    light: { sorani: 'پاک و ڕووناک', badini: 'پاک و ڕووناک', arabic: 'نظيف ومشرق', english: 'Clean and bright' },
    dark: { sorani: 'ئاسان بۆ چاو', badini: 'ئاسان بۆ چاو', arabic: 'مريح للعينين', english: 'Easy on the eyes' },
    islamic: { sorani: 'ئارام و ڕۆحانی', badini: 'ئارام و ڕۆحانی', arabic: 'هادئ وروحاني', english: 'Peaceful and spiritual' },
    liquid: { sorani: 'مۆدێرن و جوان', badini: 'مۆدێرن و جوان', arabic: 'عصري وأنيق', english: 'Modern and sleek' },
  };
  
  return translations[theme as keyof typeof translations]?.[language] || theme;
};

const getToneName = (tone: string, language: string) => {
  const translations = {
    friendly: { sorani: 'دۆستانە', badini: 'دۆستانە', arabic: 'ودود', english: 'Friendly' },
    scholar: { sorani: 'زانا', badini: 'زانا', arabic: 'عالم', english: 'Scholar' },
    study: { sorani: 'خوێندن', badini: 'خوێندن', arabic: 'دراسة', english: 'Study' },
    business: { sorani: 'کار', badini: 'کار', arabic: 'عمل', english: 'Business' },
  };
  
  return translations[tone as keyof typeof translations]?.[language] || tone;
};

const getToneDescription = (tone: string, language: string) => {
  const translations = {
    friendly: { sorani: 'گەرم و نزیک', badini: 'گەرم و نزیک', arabic: 'دافئ وقريب', english: 'Casual & warm responses' },
    scholar: { sorani: 'زانستی و سەرچاوەدار', badini: 'زانستی و سەرچاوەدار', arabic: 'أكاديمي ومرجعي', english: 'Academic and referenced' },
    study: { sorani: 'فێرکاری و ورد', badini: 'فێرکاری و ورد', arabic: 'تعليمي ومفصل', english: 'Educational and detailed' },
    business: { sorani: 'پیشەیی و کورت', badini: 'پیشەیی و کورت', arabic: 'مهني ومختصر', english: 'Professional and concise' },
  };
  
  return translations[tone as keyof typeof translations]?.[language] || tone;
};

const getAIModelDescription = (model: string, language: string) => {
  const translations = {
    basic: { 
      sorani: 'خێرا و کارا بۆ پرسیارە ئاساییەکان', 
      badini: 'خێرا و کارا بۆ پرسیارە ئاساییەکان', 
      arabic: 'سريع وفعال للأسئلة العادية', 
      english: 'Fast and efficient for everyday questions' 
    },
    advanced: { 
      sorani: 'زیرەکتر بۆ پرسیارە ئاڵۆزەکان', 
      badini: 'زیرەکتر بۆ پرسیارە ئاڵۆزەکان', 
      arabic: 'أذكى للأسئلة المعقدة', 
      english: 'Smarter for complex questions' 
    },
  };
  
  return translations[model as keyof typeof translations]?.[language] || model;
};

const getPrivacySettingTitle = (setting: string, language: string) => {
  const translations = {
    familyMode: { 
      sorani: 'دۆخی خێزان', 
      badini: 'دۆخی خێزان', 
      arabic: 'وضع العائلة', 
      english: 'Family Mode' 
    },
    showReferences: { 
      sorani: 'پیشاندانی سەرچاوەکان', 
      badini: 'پیشاندانی سەرچاوەکان', 
      arabic: 'إظهار المراجع', 
      english: 'Show References' 
    },
  };
  
  return translations[setting as keyof typeof translations]?.[language] || setting;
};

const getPrivacySettingDescription = (setting: string, language: string) => {
  const translations = {
    familyMode: { 
      sorani: 'ناوەڕۆک پاڵاوتن بۆ خێزان', 
      badini: 'ناوەڕۆک پاڵاوتن بۆ خێزان', 
      arabic: 'تصفية المحتوى للعائلة', 
      english: 'Filter responses for family-friendly content' 
    },
    showReferences: { 
      sorani: 'سەرچاوەی قورئان و حەدیس لە وەڵامەکاندا', 
      badini: 'سەرچاوەی قورئان و حەدیس لە وەڵامەکاندا', 
      arabic: 'تضمين مراجع القرآن والحديث في الإجابات', 
      english: 'Include Quran and Hadith references in responses' 
    },
  };
  
  return translations[setting as keyof typeof translations]?.[language] || setting;
};

const getFontSizeLabel = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'قەبارەی نووسین';
    case 'badini':
      return 'قەبارەی نووسین';
    case 'arabic':
      return 'حجم الخط';
    default:
      return 'Font Size';
  }
};

const getDataManagementText = (action: string, language: string) => {
  const translations = {
    clearAll: { 
      sorani: 'سڕینەوەی هەموو زانیارییەکان', 
      badini: 'سڕینەوەی هەموو زانیارییەکان', 
      arabic: 'مسح جميع البيانات', 
      english: 'Clear All Data' 
    },
  };
  
  return translations[action as keyof typeof translations]?.[language] || action;
};

const getAlertTitle = (type: string, language: string) => {
  const translations = {
    clearData: { 
      sorani: 'سڕینەوەی هەموو زانیارییەکان', 
      badini: 'سڕینەوەی هەموو زانیارییەکان', 
      arabic: 'مسح جميع البيانات', 
      english: 'Clear All Data' 
    },
    success: { 
      sorani: 'سەرکەوتوو', 
      badini: 'سەرکەوتوو', 
      arabic: 'نجح', 
      english: 'Success' 
    },
  };
  
  return translations[type as keyof typeof translations]?.[language] || type;
};

const getAlertMessage = (type: string, language: string) => {
  const translations = {
    clearData: { 
      sorani: 'ئەمە هەموو مێژووی چات، دڵخوازەکان و ڕێکخستنەکانت بە تەواوی دەسڕێتەوە. ئەم کردارە ناگەڕێتەوە.', 
      badini: 'ئەمە هەموو مێژووی چات، دڵخوازەکان و ڕێکخستنەکانت بە تەواوی دەسڕێتەوە. ئەم کردارە ناگەڕێتەوە.', 
      arabic: 'سيؤدي هذا إلى حذف جميع سجل المحادثات والمفضلة والإعدادات نهائياً. لا يمكن التراجع عن هذا الإجراء.', 
      english: 'This will permanently delete all your chat history, favorites, and settings. This action cannot be undone.' 
    },
    success: { 
      sorani: 'هەموو زانیارییەکان سڕانەوە', 
      badini: 'هەموو زانیارییەکان سڕانەوە', 
      arabic: 'تم مسح جميع البيانات', 
      english: 'All data has been cleared' 
    },
  };
  
  return translations[type as keyof typeof translations]?.[language] || type;
};

const getAlertButton = (type: string, language: string) => {
  const translations = {
    cancel: { 
      sorani: 'هەڵوەشاندنەوە', 
      badini: 'هەڵوەشاندنەوە', 
      arabic: 'إلغاء', 
      english: 'Cancel' 
    },
    delete: { 
      sorani: 'سڕینەوە', 
      badini: 'سڕینەوە', 
      arabic: 'حذف', 
      english: 'Delete All' 
    },
  };
  
  return translations[type as keyof typeof translations]?.[language] || type;
};

const getButtonText = (type: string, language: string) => {
  const translations = {
    select: { 
      sorani: 'هەڵبژاردن', 
      badini: 'هەڵبژاردن', 
      arabic: 'اختيار', 
      english: 'Select' 
    },
    selected: { 
      sorani: 'هەڵبژێردراوە', 
      badini: 'هەڵبژێردراوە', 
      arabic: 'مختار', 
      english: 'Selected' 
    },
  };
  
  return translations[type as keyof typeof translations]?.[language] || type;
};

const getVersionText = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'وەشان';
    case 'badini':
      return 'وەشان';
    case 'arabic':
      return 'الإصدار';
    default:
      return 'Version';
  }
};

const getCopyrightText = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'بە خۆشەویستییەوە دروستکراوە بۆ کۆمەڵگای کوردی ❤️';
    case 'badini':
      return 'بە خۆشەویستییەوە دروستکراوە بۆ کۆمەڵگای کوردی ❤️';
    case 'arabic':
      return 'صُنع بحب للمجتمع الكردي ❤️';
    default:
      return 'Made with ❤️ for the Kurdish community';
  }
};

const getThemeColors = (theme: string) => {
  switch (theme) {
    case 'dark':
      return ['#000000', '#1C1C1E', '#2C2C2E'];
    case 'islamic':
      return ['#0F0F23', '#1A1A3A', '#2D2D5F'];
    case 'liquid':
      return ['#F2F2F7', '#FFFFFF', '#F9F9F9'];
    default:
      return ['#FFFFFF', '#F9F9F9', '#F2F2F7'];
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  aiModelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  aiModelContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  aiModelIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  aiModelInfo: {
    flex: 1,
  },
  aiModelName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 2,
  },
  aiModelDescription: {
    fontSize: 14,
    color: '#8E8E93',
  },
  selectModelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  selectModelButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  selectModelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  selectModelTextActive: {
    color: '#FFFFFF',
  },
  switchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  switchInfo: {
    flex: 1,
  },
  switchTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  switchSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  fontSlider: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  fontLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1C1C1E',
    textAlign: 'center',
    marginBottom: 16,
  },
  fontSizeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  fontSizeButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  fontSizeButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  fontSizeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  fontSizeButtonTextActive: {
    color: '#FFFFFF',
  },
  dangerButton: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    borderRadius: 12,
    alignItems: 'center',
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
  },
  footer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  version: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 4,
  },
  copyright: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
  },
});