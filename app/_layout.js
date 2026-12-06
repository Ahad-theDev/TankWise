import { Stack } from 'expo-router';
import { colors } from '../src/theme';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#ffffff',
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="vehicle-setup" options={{ title: 'Set up your vehicle' }} />
      <Stack.Screen name="home" options={{ title: 'TankWise', headerBackVisible: false }} />
      <Stack.Screen name="add-fill-up" options={{ title: 'Add Fill-up' }} />
      <Stack.Screen name="history" options={{ title: 'History' }} />
      <Stack.Screen name="service" options={{ title: 'Service' }} />
    </Stack>
  );
}