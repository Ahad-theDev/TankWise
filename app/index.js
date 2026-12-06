import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AppInput from '../src/components/AppInput';
import AppButton from '../src/components/AppButton';
import { colors, spacing } from '../src/theme';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const errorMessage = 'Wrong email or password'; // static for now

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>TankWise</Text>
      <Text style={styles.subtitle}>Fuel and Service Tracker</Text>

      <AppInput
        label="Email"
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <AppInput
        label="Password"
        placeholder="Your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.error}>{errorMessage}</Text>

      <AppButton title="Sign in" onPress={() => router.replace('/vehicle-setup')} />
      <View style={styles.gap} />
      <AppButton title="Sign up" variant="outline" onPress={() => router.replace('/vehicle-setup')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.large,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: spacing.large * 1.5,
  },
  error: {
    color: colors.danger,
    marginBottom: spacing.medium,
  },
  gap: {
    height: spacing.small + 4,
  },
});