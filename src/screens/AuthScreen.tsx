import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  SafeAreaView,
  Animated,
} from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { useAuthStore } from '../hooks/useAuthStore';
import AppleSignInButton from '../components/AppleSignInButton';
import Button from '../components/Button';
import Card from '../components/Card';

export default function AuthScreen() {
  const { theme } = useTheme();
  const { signInWithApple, signInAsDev, error, setError } = useAuthStore();
  const [fadeAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleAppleSignIn = async () => {
    await signInWithApple();
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.headerSection}>
            <Text
              style={[
                styles.title,
                {
                  color: theme.foreground,
                },
              ]}
            >
              Basic App
            </Text>
            <Text
              style={[
                styles.subtitle,
                {
                  color: theme.mutedForeground,
                },
              ]}
            >
              Sign in with your Apple account
            </Text>
          </View>

          {/* Card with Sign In */}
          <Card style={styles.card}>
            <View style={styles.cardContent}>
              <Text
                style={[
                  styles.cardTitle,
                  {
                    color: theme.foreground,
                  },
                ]}
              >
                Welcome
              </Text>
              <Text
                style={[
                  styles.cardDescription,
                  {
                    color: theme.mutedForeground,
                  },
                ]}
              >
                Securely sign in using your Apple ID
              </Text>

              {error && (
                <View
                  style={[
                    styles.errorBox,
                    {
                      backgroundColor: theme.destructive + '20',
                      borderColor: theme.destructive,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.errorText,
                      {
                        color: theme.destructive,
                      },
                    ]}
                  >
                    {error}
                  </Text>
                </View>
              )}

              <AppleSignInButton
                onSuccess={handleAppleSignIn}
                onError={(err) => setError(err)}
              />

              {__DEV__ && (
                <Button
                  title="Vào app (Dev)"
                  onPress={signInAsDev}
                  variant="secondary"
                  size="md"
                />
              )}
            </View>
          </Card>

          {/* Footer Info */}
          <View style={styles.footer}>
            <Text
              style={[
                styles.footerText,
                {
                  color: theme.mutedForeground,
                },
              ]}
            >
              Your privacy is important to us. We use secure authentication.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  headerSection: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  card: {
    marginBottom: 32,
  },
  cardContent: {
    gap: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  errorBox: {
    borderRadius: 6,
    borderWidth: 1,
    padding: 12,
  },
  errorText: {
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});
