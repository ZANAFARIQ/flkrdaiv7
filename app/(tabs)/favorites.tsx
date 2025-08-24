import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Share,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, Share2, Trash2, BookOpen, Menu } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSettings } from '@/hooks/useSettings';
import { ChatBubble } from '@/components/ChatBubble';

interface FavoriteMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  tags?: string[];
  category?: string;
}

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<FavoriteMessage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { settings } = useSettings();
  const navigation = useNavigation();

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorite_messages');
      if (stored) {
        const parsed = JSON.parse(stored);
        setFavorites(parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        })));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const saveFavorites = async (newFavorites: FavoriteMessage[]) => {
    try {
      await AsyncStorage.setItem('favorite_messages', JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  };

  const removeFavorite = async (id: string) => {
    Alert.alert(
      'Remove Favorite',
      'Are you sure you want to remove this from favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const newFavorites = favorites.filter(fav => fav.id !== id);
            setFavorites(newFavorites);
            await saveFavorites(newFavorites);
          },
        },
      ]
    );
  };

  const shareMessage = async (message: FavoriteMessage) => {
    try {
      await Share.share({
        message: `FLKRD AI V7 - ${message.isUser ? 'Question' : 'Answer'}:\n\n${message.text}`,
        title: 'Shared from FLKRD AI V7',
      });
    } catch (error) {
      console.error('Error sharing message:', error);
    }
  };

  const exportFavorites = async () => {
    try {
      const exportData = favorites.map(fav => ({
        text: fav.text,
        type: fav.isUser ? 'Question' : 'Answer',
        date: fav.timestamp.toISOString(),
        category: fav.category || 'General',
      }));

      await Share.share({
        message: `FLKRD AI V7 Favorites Export:\n\n${JSON.stringify(exportData, null, 2)}`,
        title: 'FLKRD AI V7 Favorites',
      });
    } catch (error) {
      console.error('Error exporting favorites:', error);
    }
  };

  const categories = ['all', 'islamic', 'study', 'personal', 'business'];
  const filteredFavorites = selectedCategory === 'all' 
    ? favorites 
    : favorites.filter(fav => fav.category === selectedCategory);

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
            <Heart size={24} color="#FF3B30" strokeWidth={2} />
            <Text style={styles.title}>
              {getFavoritesTitle(settings.language)}
            </Text>
          </View>
          <TouchableOpacity onPress={exportFavorites} style={styles.exportButton}>
            <Share2 size={20} color="#007AFF" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category && styles.categoryButtonTextActive,
                ]}
              >
                {getCategoryName(category, settings.language)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </BlurView>

      {/* Favorites List */}
      <ScrollView style={styles.favoritesContainer} showsVerticalScrollIndicator={false}>
        {filteredFavorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <BookOpen size={48} color="#8E8E93" strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>
              {getEmptyTitle(settings.language)}
            </Text>
            <Text style={styles.emptySubtitle}>
              {getEmptySubtitle(settings.language)}
            </Text>
          </View>
        ) : (
          <View style={styles.favoritesContent}>
            {filteredFavorites.map((favorite) => (
              <View key={favorite.id} style={styles.favoriteItem}>
                <ChatBubble message={favorite} />
                <View style={styles.favoriteActions}>
                  <TouchableOpacity
                    onPress={() => shareMessage(favorite)}
                    style={styles.actionButton}
                  >
                    <Share2 size={16} color="#007AFF" strokeWidth={2} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => removeFavorite(favorite.id)}
                    style={styles.actionButton}
                  >
                    <Trash2 size={16} color="#FF3B30" strokeWidth={2} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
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
      return ['#F2F2F7', '#FFFFFF', '#F9F9F9'];
    default:
      return ['#FFFFFF', '#F9F9F9', '#F2F2F7'];
  }
};

const getFavoritesTitle = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'دڵخوازەکان';
    case 'badini':
      return 'دڵخوازەکان';
    case 'arabic':
      return 'المفضلة';
    default:
      return 'Favorites';
  }
};

const getCategoryName = (category: string, language: string) => {
  const translations = {
    all: { sorani: 'هەموو', badini: 'هەموو', arabic: 'الكل', english: 'All' },
    islamic: { sorani: 'ئیسلامی', badini: 'ئیسلامی', arabic: 'إسلامي', english: 'Islamic' },
    study: { sorani: 'خوێندن', badini: 'خوێندن', arabic: 'دراسة', english: 'Study' },
    personal: { sorani: 'کەسی', badini: 'کەسی', arabic: 'شخصي', english: 'Personal' },
    business: { sorani: 'کار', badini: 'کار', arabic: 'عمل', english: 'Business' },
  };
  
  return translations[category as keyof typeof translations][language] || category;
};

const getEmptyTitle = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'هیچ دڵخوازێک نییە';
    case 'badini':
      return 'هیچ دڵخوازێک نییە';
    case 'arabic':
      return 'لا توجد مفضلة';
    default:
      return 'No Favorites Yet';
  }
};

const getEmptySubtitle = (language: string) => {
  switch (language) {
    case 'sorani':
      return 'پەیامەکان لە چاتەکە زیاد بکە';
    case 'badini':
      return 'پەیامەکان لە چاتەکە زیاد بکە';
    case 'arabic':
      return 'أضف الرسائل من المحادثة';
    default:
      return 'Add messages from your chats';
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
  exportButton: {
    padding: 10,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  categoryContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  categoryButtonTextActive: {
    color: '#FFFFFF',
  },
  favoritesContainer: {
    flex: 1,
  },
  favoritesContent: {
    padding: 20,
  },
  favoriteItem: {
    marginBottom: 16,
  },
  favoriteActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
});