import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Heart, Copy, Share2 } from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  language?: string;
  tone?: string;
  isStreaming?: boolean;
}

interface ChatBubbleProps {
  message: Message;
  onFavorite?: (message: Message) => void;
  onCopy?: (text: string) => void;
  onShare?: (message: Message) => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  onFavorite,
  onCopy,
  onShare,
}) => {
  const { settings } = useSettings();

  const isRTL = settings.language === 'arabic' || 
                settings.language === 'sorani' || 
                settings.language === 'badini';

  return (
    <View style={[
      styles.container,
      message.isUser ? styles.userContainer : styles.aiContainer,
    ]}>
      <View style={[
        styles.bubble,
        message.isUser ? styles.userBubble : styles.aiBubble,
        message.isStreaming && styles.streamingBubble,
      ]}>
        {!message.isUser && !message.isStreaming && (
          <BlurView 
            intensity={Platform.OS === 'ios' ? 80 : 60} 
            tint={settings.theme === 'dark' ? 'dark' : 'light'} 
            style={styles.blurBackground} 
          />
        )}
        
        {message.isStreaming && (
          <BlurView 
            intensity={Platform.OS === 'ios' ? 90 : 70} 
            tint="light" 
            style={[styles.blurBackground, styles.streamingBlur]} 
          />
        )}
        
        <Text style={[
          styles.messageText,
          message.isUser ? styles.userText : styles.aiText,
          isRTL && styles.rtlText,
          message.isStreaming && styles.streamingText,
        ]}>
          {message.text}
          {message.isStreaming && (
            <Text style={styles.cursor}>|</Text>
          )}
        </Text>
        
        {!message.isStreaming && (
          <View style={styles.messageInfo}>
            <Text style={styles.timestamp}>
              {message.timestamp.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
            
            {message.tone && (
              <View style={styles.toneIndicator}>
                <Text style={styles.toneText}>{message.tone}</Text>
              </View>
            )}
          </View>
        )}
        
        {message.isStreaming && (
          <View style={styles.streamingInfo}>
            <View style={styles.streamingDots}>
              <View style={[styles.streamingDot, styles.streamingDot1]} />
              <View style={[styles.streamingDot, styles.streamingDot2]} />
              <View style={[styles.streamingDot, styles.streamingDot3]} />
            </View>
            <Text style={styles.streamingLabel}>Live</Text>
          </View>
        )}
      </View>

      {!message.isUser && !message.isStreaming && (
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => onFavorite?.(message)}
            style={styles.actionButton}
          >
            <Heart size={14} color="#8E8E93" strokeWidth={2} />
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => onCopy?.(message.text)}
            style={styles.actionButton}
          >
            <Copy size={14} color="#8E8E93" strokeWidth={2} />
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => onShare?.(message)}
            style={styles.actionButton}
          >
            <Share2 size={14} color="#8E8E93" strokeWidth={2} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  aiContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  userBubble: {
    backgroundColor: '#007AFF',
    borderBottomRightRadius: 12,
  },
  aiBubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderBottomLeftRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  streamingBubble: {
    backgroundColor: 'rgba(0, 122, 255, 0.05)',
    borderColor: 'rgba(0, 122, 255, 0.2)',
    borderWidth: 1.5,
  },
  blurBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
  },
  streamingBlur: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  aiText: {
    color: '#1C1C1E',
    fontWeight: '400',
  },
  streamingText: {
    color: '#007AFF',
    fontWeight: '500',
  },
  cursor: {
    color: '#007AFF',
    fontWeight: 'bold',
    opacity: 0.7,
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  messageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  streamingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  streamingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streamingDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#007AFF',
    marginHorizontal: 1,
  },
  streamingDot1: {
    opacity: 1,
  },
  streamingDot2: {
    opacity: 0.7,
  },
  streamingDot3: {
    opacity: 0.4,
  },
  streamingLabel: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  timestamp: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '400',
  },
  toneIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderWidth: 0.5,
    borderColor: 'rgba(0, 122, 255, 0.2)',
  },
  toneText: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 4,
    marginLeft: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginRight: 8,
    borderWidth: 0.5,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
});