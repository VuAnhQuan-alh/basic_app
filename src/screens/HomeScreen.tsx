import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  SafeAreaView,
  Animated,
  Switch,
} from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { useAuthStore } from '../hooks/useAuthStore';
import { useThemeStore } from '../hooks/useThemeStore';
import Button from '../components/Button';
import Card from '../components/Card';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { user, signOut } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const [fadeAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleSignOut = async () => {
    await signOut();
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
              Welcome
            </Text>
            <Text
              style={[
                styles.subtitle,
                {
                  color: theme.mutedForeground,
                },
              ]}
            >
              {user?.name || 'User'}
            </Text>
          </View>

          {/* User Profile Card */}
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
                Profile
              </Text>
              {user?.email && (
                <View style={styles.profileField}>
                  <Text
                    style={[
                      styles.fieldLabel,
                      {
                        color: theme.mutedForeground,
                      },
                    ]}
                  >
                    Email
                  </Text>
                  <Text
                    style={[
                      styles.fieldValue,
                      {
                        color: theme.foreground,
                      },
                    ]}
                  >
                    {user.email}
                  </Text>
                </View>
              )}
              {user?.givenName && (
                <View style={styles.profileField}>
                  <Text
                    style={[
                      styles.fieldLabel,
                      {
                        color: theme.mutedForeground,
                      },
                    ]}
                  >
                    Given Name
                  </Text>
                  <Text
                    style={[
                      styles.fieldValue,
                      {
                        color: theme.foreground,
                      },
                    ]}
                  >
                    {user.givenName}
                  </Text>
                </View>
              )}
            </View>
          </Card>

          {/* Theme Settings Card */}
          <Card style={styles.card}>
            <View style={styles.cardContent}>
              <View style={styles.themeHeader}>
                <Text
                  style={[
                    styles.cardTitle,
                    {
                      color: theme.foreground,
                    },
                  ]}
                >
                  Settings
                </Text>
              </View>

              {/* Theme Toggle */}
              <View style={styles.settingItem}>
                <View style={styles.settingLabel}>
                  <Text
                    style={[
                      styles.settingText,
                      {
                        color: theme.foreground,
                      },
                    ]}
                  >
                    Dark Mode
                  </Text>
                  <Text
                    style={[
                      styles.settingDescription,
                      {
                        color: theme.mutedForeground,
                      },
                    ]}
                  >
                    {isDark ? 'Enabled' : 'Disabled'}
                  </Text>
                </View>
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ false: theme.border, true: theme.accent }}
                  thumbColor={isDark ? theme.primary : theme.card}
                />
              </View>
            </View>
          </Card>

          {/* Sign Out Button */}
          <Button
            title="Sign Out"
            onPress={handleSignOut}
            variant="destructive"
            size="lg"
            style={styles.signOutButton}
          />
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
  },
  content: {
    flex: 1,
  },
  headerSection: {
    marginBottom: 32,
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
    marginBottom: 16,
  },
  cardContent: {
    gap: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  profileField: {
    paddingVertical: 8,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: 14,
  },
  themeHeader: {
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingLabel: {
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
  },
  signOutButton: {
    marginTop: 32,
  },
});
