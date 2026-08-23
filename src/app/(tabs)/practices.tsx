import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy, practices } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function Practices() {
  const router = useRouter();
  return (
    <Screen>
      <TopBar kicker={copy.practices.kicker} title={copy.practices.title} />
      <Text style={styles.lead}>{copy.practices.lead}</Text>
      {practices.map((practice) => (
        <Pressable
          key={practice.id}
          accessibilityRole="button"
          style={styles.card}
          onPress={() => router.push(`/practice/${practice.id}`)}
        >
          <Text style={styles.kind}>{practice.kind === 'ground' ? 'Ground' : 'Cut-through'}</Text>
          <Text style={styles.title}>{practice.title}</Text>
          <Text style={styles.summary}>{practice.summary}</Text>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.dim,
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
  kind: {
    ...type.label,
    color: color.ember,
  },
  title: {
    ...type.title,
  },
  summary: {
    ...type.dim,
  },
});
