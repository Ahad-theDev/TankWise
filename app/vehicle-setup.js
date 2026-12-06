import { useRouter } from 'expo-router';
import Placeholder from '../src/components/Placeholder';
import AppButton from '../src/components/AppButton';

export default function VehicleSetupScreen() {
  const router = useRouter();
  return (
    <Placeholder name="Vehicle Setup">
      <AppButton title="Save" onPress={() => router.replace('/home')} />
    </Placeholder>
  );
}