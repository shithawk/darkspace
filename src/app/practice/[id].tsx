import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { practices } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Practice() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const practice = practices.find((item) => item.id === id);
  const [step, setStep] = useState(0);

  if (!practice) {
    return (
      <Screen>
        <TopBar back title="Missing" />
        <Text style={styles.body}>That practice is not here.</Text>
      </Screen>
    );
  }

  const last = step >= practice.steps.length - 1;

  return (
    <Screen
      footer={
        <View style={{ width: '100%', maxWidth: 560, gap: 10 }}>
          <Button
            label={last ? 'Done. Back to the room.' : 'Next'}
            onPress={() => {
              if (last) router.back();
              else setStep((n) => n + 1);
            }}
          />
          {step > 0 ? (
            <Button variant="ghost" label="Back a step" onPress={() => setStep((n) => n - 1)} />
          ) : null}
        </View>
      }
    >
      <TopBar back kicker={practice.kind === 'ground' ? 'Ground' : 'Cut-through'} title={practice.title} />
      <Text style={styles.summary}>{practice.summary}</Text>
      <Text style={styles.count}>
        {step + 1} / {practice.steps.length}
      </Text>
      <Text style={styles.step}>{practice.steps[step]}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    ...type.dim,
    marginBottom: space.xl,
  },
  count: {
    ...type.label,
    marginBottom: space.md,
  },
  step: {
    ...type.body,
    fontSize: 22,
    lineHeight: 32,
    color: color.bone,
  },
  body: {
    ...type.body,
  },
});
