import { useState } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import AppInput from '../src/components/AppInput';
import AppButton from '../src/components/AppButton';
import ResultCard from '../src/components/ResultCard';
import { colors, spacing } from '../src/theme';

export default function AddFillUpScreen() {
  const [meter, setMeter] = useState('');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('265.45'); // pre-filled, user can change it
  const [saved, setSaved] = useState(false);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <AppInput
        label="Meter reading (km)"
        placeholder="e.g. 15540"
        keyboardType="numeric"
        value={meter}
        onChangeText={setMeter}
      />
      <AppInput
        label="Amount paid (Rs)"
        placeholder="e.g. 2000"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <AppInput
        label="Petrol price per litre (Rs)"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <AppButton title="Save" onPress={() => setSaved(true)} />

      <Text style={styles.note}>
        Note: fill the tank full each time. Mileage is only correct when the tank is full.
      </Text>

      {saved && <ResultCard litres="7.53" distance="340" kmPerLitre="45.2" />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.large,
  },
  note: {
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.medium,
    textAlign: 'center',
  },
});