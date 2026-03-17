import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, View, ActivityIndicator } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import { useTheme } from '../theme/ThemeProvider';

interface AppleSignInButtonProps {
  onSuccess: () => Promise<void> | void;
  onError: (error: string) => void;
}

export default function AppleSignInButton({
  onSuccess,
  onError,
}: AppleSignInButtonProps) {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;

    AppleAuthentication.isAvailableAsync()
      .then((available) => {
        if (mounted) {
          setIsAvailable(available);
        }
      })
      .catch(() => {
        if (mounted) {
          setIsAvailable(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const getErrorMessage = (error: any) => {
    switch (error?.code) {
      case 'ERR_REQUEST_CANCELED':
        return '';
      case 'ERR_REQUEST_UNKNOWN':
      case 'ERR_REQUEST_FAILED':
        return 'Apple Sign In chưa sẵn sàng. Hãy kiểm tra bundle ID, capability Sign In with Apple, và chạy lại app sau khi build lại iOS.';
      default:
        return error?.message || 'Không thể đăng nhập với Apple';
    }
  };

  const handleAppleSignIn = async () => {
    setLoading(true);
    try {
      await onSuccess();
    } catch (error: any) {
      const message = getErrorMessage(error);
      if (message) {
        onError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (isAvailable === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color={theme.primary} />
      </View>
    );
  }

  if (!isAvailable) {
    return (
      <View
        style={[
          styles.unavailableBox,
          {
            backgroundColor: theme.muted,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.unavailableText, { color: theme.mutedForeground }]}>
          Apple Sign In chỉ khả dụng trên iOS hỗ trợ tính năng này. Nên test trên thiết bị thật hoặc development build iOS đã bật capability.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}
    >
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="small" color={theme.primaryForeground} />
        </View>
      )}
      <AppleAuthentication.AppleAuthenticationButton
        buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
        buttonStyle={
          theme.primary === '#18181b'
            ? AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
            : AppleAuthentication.AppleAuthenticationButtonStyle.WHITE_OUTLINE
        }
        cornerRadius={8}
        style={styles.button}
        onPress={handleAppleSignIn}
        disabled={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    position: 'relative',
  },
  button: {
    width: '100%',
    height: 50,
  },
  loadingContainer: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.18)',
    borderRadius: 8,
  },
  unavailableBox: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
  unavailableText: {
    fontSize: 13,
    lineHeight: 18,
  },
});
