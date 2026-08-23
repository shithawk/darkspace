import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { formatWhen } from '@/lib/time';
import { useStore } from '@/store/StoreProvider';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Journal() {
  const { entries, saveEntry } = useStore();
  const [body, setBody] = useState('');
  const [prompt, setPrompt] = useState<string | undefined>(copy.journal.prompts[0]);
  const canSave = body.trim().length > 0;

  const shuffledHint = useMemo(() => prompt, [prompt]);

  return (
    <Screen
      footer={
        <View style={{ width: '100%', maxWidth: 560 }}>
          <Button
            label={copy.journal.save}
            disabled={!canSave}
            onPress={async () => {
              await saveEntry({ body: body.trim(), prompt });
              setBody('');
            }}
          />
        </View>
      }
    >
      <TopBar kicker={copy.journal.kicker} title={copy.journal.title} />
      <Text style={styles.lead}>{copy.journal.lead}</Text>

      <View style={styles.prompts}>
        {copy.journal.prompts.map((item) => (
        <Pressable
          key={item}
          accessibilityRole="button"
          onPress={() => setPrompt(item)}
          style={[styles.chip, prompt === item && styles.chipOn]}
        >
            <Text style={[styles.chipText, prompt === item && styles.chipTextOn]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Field
        multiline
        value={body}
        onChangeText={setBody}
        placeholder={shuffledHint}
      />

      {entries.length === 0 ? (
        <Text style={styles.empty}>{copy.journal.empty}</Text>
      ) : (
        entries.map((entry) => (
          <View key={entry.id} style={styles.entry}>
            <Text style={styles.when}>{formatWhen(entry.at)}</Text>
            {entry.prompt ? <Text style={styles.prompt}>{entry.prompt}</Text> : null}
            <Text style={styles.body}>{entry.body}</Text>
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.dim,
    marginBottom: space.lg,
  },
  prompts: {
    gap: space.sm,
    marginBottom: space.md,
  },
  chip: {
    borderWidth: 1,
    borderColor: color.line,
    paddingVertical: 8,
    paddingHorizontal: space.md,
    borderRadius: 2,
  },
  chipOn: {
    borderColor: color.ember,
  },
  chipText: {
    ...type.small,
    color: color.boneDim,
  },
  chipTextOn: {
    color: color.bone,
  },
  empty: {
    ...type.dim,
    fontStyle: 'italic',
    marginTop: space.md,
  },
  entry: {
    borderTopWidth: 1,
    borderTopColor: color.line,
    paddingVertical: space.md,
    gap: 6,
  },
  when: {
    ...type.label,
  },
  prompt: {
    ...type.small,
    fontStyle: 'italic',
  },
  body: {
    ...type.body,
  },
});
