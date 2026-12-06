import { useState } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AppInput from '../src/components/AppInput';
import AppButton from '../src/components/AppButton';
import ChoiceToggle from '../src/components/ChoiceToggle';
import { colors, spacing } from '../src/theme';

export default function VehicleSetupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [type, setType] = useState('Bike');
  const [meter, setMeter] = useState('');

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.intro}>
        Tell us about your vehicle once. You can start logging fill-ups right after.
      </Text>

      <AppInput
        label="Vehicle name"
        placeholder="e.g. Honda CG 125"
        value={name}
        onChangeText={setName}
      />

      <ChoiceToggle
        label="Vehicle type"
        options={['Bike', 'Car']}
        selected={type}
        onSelect={setType}
      />

      <AppInput
        label="Meter reading (km)"
        placeholder="e.g. 15200"
        keyboardType="numeric"
        value={meter}
        onChangeText={setMeter}
      />
      <Text style={styles.hint}>
        Use the meter reading from the last time you filled the tank full.
      </Text>

      <AppButton title="Save" onPress={() => router.replace('/home')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.large,
  },
  intro: {
    fontSize: 15,
    color: colors.muted,
    marginBottom: spacing.large,
  },
  hint: {
    fontSize: 13,
    color: colors.muted,
    marginTop: -spacing.small,
    marginBottom: spacing.large,
  },
});