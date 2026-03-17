import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import { useTheme } from '../theme/ThemeProvider';

interface AppleSignInButtonProps {
  onSuccess: () => void;
  onError: (error: string) => void;
}

export default function AppleSignInButton({
  onSuccess,
  onError,
}: AppleSignInButtonProps) {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const handleAppleSignIn = async () => {
    setLoading(true);
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      onSuccess();
    } catch (error: any) {
      if (error.code !== 'ERR_CANCELED') {
        onError(error.message || 'Failed to sign in with Apple');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: theme.primary,
        },
      ]}
      onPress={handleAppleSignIn}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color={theme.primaryForeground} />
      ) : (
        <View style={styles.content}>
          <Text
            style={[
              styles.text,
              {
                color: theme.primaryForeground,
              },
            ]}
          >
            Sign In with Apple
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
