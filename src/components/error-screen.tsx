import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { colors, fontSizes, spacing } from '@/theme';

type Props = {
  title: string;
  message: string;
  details?: string[];
  onRetry?: () => void;
};

// A full-screen message for when the app cannot continue.
// It uses no providers, so it still works when something around it has failed.
export function ErrorScreen({ title, message, details, onRetry }: Props) {
  // Without this, the splash screen could stay on top and hide the message.
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text style={styles.text}>{message}</Text>
        {details?.map((line) => (
          <Text key={line} style={styles.text}>
            • {line}
          </Text>
        ))}
        {onRetry ? <Button label="Try again" onPress={onRetry} /> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: { color: colors.text, fontSize: fontSizes.xl, fontWeight: '700' },
  text: { color: colors.text, fontSize: fontSizes.md },
});
