import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Crown, 
  Menu, 
  Zap, 
  Shield, 
  Infinity, 
  Star,
  Check,
  Sparkles
} from 'lucide-react-native';
import { useSettings } from '@/hooks/useSettings';

export default function PremiumScreen() {
  const { settings } = useSettings();
  const navigation = useNavigation();

  const premiumFeatures = [
    {
      icon: Zap,
      title: 'Unlimited Messages',
      description: 'No daily limits on AI conversations',
      color: '#FF9500',
    },
    {
      icon: Sparkles,
      title: 'Advanced AI Models',
      description: 'Access to GPT-4 and Claude Sonnet',
      color: '#5856D6',
    },
    {
      icon: Shield,
      title: 'Priority Support',
      description: '24/7 premium customer support',
      color: '#34C759',
    },
    {
      icon: Infinity,
      title: 'Unlimited History',
      description: 'Keep all your conversations forever',
      color: '#007AFF',
    },
    {
      icon: Star,
      title: 'Custom Personalities',
      description: 'Create and train custom AI assistants',
      color: '#FF3B30',
    },
  ];

  const plans = [
    {
      name: 'Monthly',
      price: '$9.99',
      period: '/month',
      popular: false,
    },
    {
      name: 'Yearly',
      price: '$99.99',
      period: '/year',
      popular: true,
      savings: 'Save 17%',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        style={styles.backgroundGradient}
      />

      {/* Header */}
      <BlurView 
        intensity={Platform.OS === 'ios' ? 100 : 80} 
        tint="light" 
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
            <Crown size={28} color="#FFD700" strokeWidth={2.5} />
            <Text style={styles.title}>FLKRD AI Pro</Text>
          </View>
        </View>
        
        <Text style={styles.subtitle}>
          Unlock the full potential of AI assistance
        </Text>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Features */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Premium Features</Text>
          
          {premiumFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <BlurView 
                key={index}
                intensity={Platform.OS === 'ios' ? 80 : 60} 
                tint="light" 
                style={styles.featureItem}
              >
                <View style={[styles.featureIcon, { backgroundColor: `${feature.color}15` }]}>
                  <Icon size={24} color={feature.color} strokeWidth={2} />
                </View>
                
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>{feature.description}</Text>
                </View>
                
                <Check size={20} color="#34C759" strokeWidth={2.5} />
              </BlurView>
            );
          })}
        </View>

        {/* Pricing Plans */}
        <View style={styles.pricingSection}>
          <Text style={styles.sectionTitle}>Choose Your Plan</Text>
          
          {plans.map((plan, index) => (
            <BlurView 
              key={index}
              intensity={Platform.OS === 'ios' ? 90 : 70} 
              tint="light" 
              style={[styles.planItem, plan.popular && styles.popularPlan]}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>Most Popular</Text>
                </View>
              )}
              
              <View style={styles.planContent}>
                <Text style={styles.planName}>{plan.name}</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.planPrice}>{plan.price}</Text>
                  <Text style={styles.planPeriod}>{plan.period}</Text>
                </View>
                {plan.savings && (
                  <Text style={styles.savingsText}>{plan.savings}</Text>
                )}
              </View>
              
              <TouchableOpacity style={[styles.selectButton, plan.popular && styles.selectButtonPopular]}>
                <Text style={[styles.selectButtonText, plan.popular && styles.selectButtonTextPopular]}>
                  Select Plan
                </Text>
              </TouchableOpacity>
            </BlurView>
          ))}
        </View>

        {/* Benefits */}
        <BlurView 
          intensity={Platform.OS === 'ios' ? 80 : 60} 
          tint="light" 
          style={styles.benefitsContainer}
        >
          <Text style={styles.benefitsTitle}>Why Go Premium?</Text>
          <Text style={styles.benefitsText}>
            Join thousands of users who have upgraded to unlock the full power of FLKRD AI. 
            Get unlimited access to advanced AI models, priority support, and exclusive features 
            designed to enhance your learning and productivity.
          </Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>50K+</Text>
              <Text style={styles.statLabel}>Happy Users</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>99.9%</Text>
              <Text style={styles.statLabel}>Uptime</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24/7</Text>
              <Text style={styles.statLabel}>Support</Text>
            </View>
          </View>
        </BlurView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Cancel anytime • No hidden fees • 7-day free trial
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 16,
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1C1C1E',
    marginLeft: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 16,
    textAlign: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#8E8E93',
  },
  pricingSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  planItem: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  popularPlan: {
    borderColor: '#007AFF',
    borderWidth: 2,
    shadowColor: '#007AFF',
    shadowOpacity: 0.3,
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    left: 20,
    right: 20,
    backgroundColor: '#007AFF',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  popularText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  planContent: {
    alignItems: 'center',
    marginBottom: 16,
  },
  planName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    fontSize: 32,
    fontWeight: '800',
    color: '#007AFF',
  },
  planPeriod: {
    fontSize: 16,
    color: '#8E8E93',
    marginLeft: 4,
  },
  savingsText: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
    marginTop: 4,
  },
  selectButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.2)',
    alignItems: 'center',
  },
  selectButtonPopular: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  selectButtonTextPopular: {
    color: '#FFFFFF',
  },
  benefitsContainer: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  benefitsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    textAlign: 'center',
    marginBottom: 12,
  },
  benefitsText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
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