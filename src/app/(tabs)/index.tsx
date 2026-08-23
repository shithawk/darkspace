import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy, practices } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { startOfDay } from '@/lib/time';
import { useStore } from '@/store/StoreProvider';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Today() {
  const { profile, checkIns, entries, circles } = useStore();
  const router = useRouter();
  const todayIn = checkIns.find((item) => item.at >= startOfDay());
  const latestEntry = entries[0];
  const circle = circles[0];
  const suggested = practices[todayIn && todayIn.load >= 4 ? 2 : 0];

  return (
    <Screen>
      <TopBar kicker={copy.today.kicker} title={profile?.name ? `${profile.name}.` : copy.appName} />
      <Text style={styles.lead}>{todayIn ? copy.today.checkedIn : copy.today.emptyCheckIn}</Text>

      <Button
        label={todayIn ? 'Check in again' : 'Check in'}
        onPress={() => router.push('/check-in')}
        style={{ marginBottom: space.lg }}
      />

      <Pressable accessibilityRole="button" style={styles.card} onPress={() => router.push('/(tabs)/journal')}>
        <Text style={styles.label}>{copy.today.write}</Text>
        <Text style={styles.cardBody}>
          {latestEntry ? latestEntry.body.slice(0, 140) : copy.journal.empty}
        </Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        style={styles.card}
        onPress={() => router.push(`/practice/${suggested.id}`)}
      >
        <Text style={styles.label}>{copy.today.practice}</Text>
        <Text style={styles.cardTitle}>{suggested.title}</Text>
        <Text style={styles.cardBody}>{suggested.summary}</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        style={styles.card}
        onPress={() => router.push(circle ? `/circle/${circle.id}` : '/(tabs)/circles')}
      >
        <Text style={styles.label}>{copy.today.circle}</Text>
        <Text style={styles.cardBody}>
          {circle
            ? `${circle.name} · ${circle.members.length} of 8`
            : copy.today.noCircle}
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.body,
    marginBottom: space.lg,
  },
  card: {
    borderWidth: 1,
    borderColor: color.line,
    backgroundColor: color.field,
    padding: space.md,
    marginBottom: space.md,
    borderRadius: 2,
    gap: 6,
  },
  label: {
    ...type.label,
  },
  cardTitle: {
    ...type.title,
    fontSize: 20,
  },
  cardBody: {
    ...type.dim,
  },
});
