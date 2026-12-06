import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AppButton from '../src/components/AppButton';
import StatBox from '../src/components/StatBox';
import StatusBadge from '../src/components/StatusBadge';
import { colors, radius, spacing } from '../src/theme';

// Sample data for the static version. Later this comes from Firebase.
const summary = {
  price: '265.45',
  priceDate: '1 Dec 2026',
  avgKmPerLitre: '42.5',
  costPerKm: '6.2',
  spentThisMonth: '5,400',
  nextService: {
    name: 'Oil change',
    status: 'Due soon',
    detail: 'Due in about 300 km',
  },
};

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.priceCard}>
        <Text style={styles.priceLabel}>Petrol price per litre</Text>
        <Text style={styles.price}>Rs {summary.price}</Text>
        <Text style={styles.priceDate}>Set on {summary.priceDate}</Text>
      </View>

      <View style={styles.statsRow}>
        <StatBox label="Average mileage" value={summary.avgKmPerLitre} unit="km/litre" />
        <StatBox label="Cost per km" value={summary.costPerKm} unit="Rs" />
        <StatBox label="Spent this month" value={summary.spentThisMonth} unit="Rs" />
      </View>

      <View style={styles.serviceCard}>
        <Text style={styles.sectionTitle}>Next service due</Text>
        <Text style={styles.serviceName}>{summary.nextService.name}</Text>
        <Text style={styles.serviceDetail}>{summary.nextService.detail}</Text>
        <StatusBadge status={summary.nextService.status} />
      </View>

      <AppButton title="Add Fill-up" onPress={() => router.push('/add-fill-up')} />

      <View style={styles.buttonRow}>
        <View style={styles.buttonHalf}>
          <AppButton title="History" variant="outline" onPress={() => router.push('/history')} />
        </View>
        <View style={styles.buttonHalf}>
          <AppButton title="Service" variant="outline" onPress={() => router.push('/service')} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.large,
    gap: spacing.medium,
  },
  priceCard: {
    backgroundColor: colors.primary,
    borderRadius: radius,
    padding: spacing.large,
  },
  priceLabel: {
    color: '#c8e6c9',
    fontSize: 14,
  },
  price: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  priceDate: {
    color: '#c8e6c9',
    fontSize: 13,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.small + 2,
  },
  serviceCard: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.medium,
    gap: 4,
  },
  sectionTitle: {
    fontSize: 13,
    color: colors.muted,
  },
  serviceName: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  serviceDetail: {
    fontSize: 14,
    color: colors.muted,
    marginBottom: 6,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.small + 4,
  },
  buttonHalf: {
    flex: 1,
  },
});