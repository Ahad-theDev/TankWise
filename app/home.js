import { View } from 'react-native';
import { useRouter } from 'expo-router';
import Placeholder from '../src/components/Placeholder';
import AppButton from '../src/components/AppButton';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <Placeholder name="Home">
      <AppButton title="Add Fill-up" onPress={() => router.push('/add-fill-up')} />
      <View style={{ height: 12 }} />
      <AppButton title="History" variant="outline" onPress={() => router.push('/history')} />
      <View style={{ height: 12 }} />
      <AppButton title="Service" variant="outline" onPress={() => router.push('/service')} />
    </Placeholder>
  );
}