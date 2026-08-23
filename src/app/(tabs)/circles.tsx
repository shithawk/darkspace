import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { CIRCLE_CAP, useStore } from '@/store/StoreProvider';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Circles() {
  const { circles, createCircle, joinCircle } = useStore();
  const router = useRouter();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  return (
    <Screen>
      <TopBar kicker={copy.circles.kicker} title={copy.circles.title} />
      <Text style={styles.lead}>{copy.circles.lead}</Text>
      <Text style={styles.note}>{copy.circles.localNote}</Text>

      {circles.length === 0 ? <Text style={styles.empty}>{copy.circles.empty}</Text> : null}

      {circles.map((circle) => (
        <Pressable
          key={circle.id}
          accessibilityRole="button"
          style={styles.card}
          onPress={() => router.push(`/circle/${circle.id}`)}
        >
          <Text style={styles.cardTitle}>{circle.name}</Text>
          <Text style={styles.meta}>
            {circle.members.length} of {CIRCLE_CAP} · code {circle.inviteCode}
          </Text>
        </Pressable>
      ))}

      <View style={styles.block}>
        <Field label={copy.circles.nameLabel} value={name} onChangeText={setName} placeholder="The kitchen table" />
        <Button
          label={copy.circles.create}
          disabled={name.trim().length === 0}
          onPress={async () => {
            const circle = await createCircle(name);
            setName('');
            router.push(`/circle/${circle.id}`);
          }}
        />
      </View>

      <View style={styles.block}>
        <Field
          label={copy.circles.codeLabel}
          value={code}
          onChangeText={setCode}
          autoCapitalize="characters"
          placeholder="K7M2QX"
        />
        <Button
          label={copy.circles.join}
          variant="ghost"
          disabled={code.trim().length < 4}
          onPress={async () => {
            const joined = await joinCircle(code);
            if (!joined) {
              setError('No circle with that code on this device, or it is full. Eight is the ceiling.');
              return;
            }
            setError('');
            setCode('');
            router.push(`/circle/${joined.id}`);
          }}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.body,
    marginBottom: space.md,
  },
  note: {
    ...type.dim,
    fontStyle: 'italic',
    marginBottom: space.lg,
  },
  empty: {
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
    gap: 4,
  },
  cardTitle: {
    ...type.title,
    fontSize: 20,
  },
  meta: {
    ...type.small,
  },
  block: {
    marginTop: space.lg,
    gap: space.sm,
  },
  error: {
    ...type.small,
    color: color.danger,
    marginTop: space.sm,
  },
});
