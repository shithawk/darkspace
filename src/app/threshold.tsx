import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Screen } from '@/components/Screen';
import { copy } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { useStore } from '@/store/StoreProvider';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

function Check({
  label,
  on,
  onToggle,
}: {
  label: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={onToggle} style={styles.check}>
      <View style={[styles.box, on && styles.boxOn]}>{on ? <Text style={styles.mark}>+</Text> : null}</View>
      <Text style={styles.checkLabel}>{label}</Text>
    </Pressable>
  );
}

export default function Threshold() {
  const { completeThreshold } = useStore();
  const router = useRouter();
  const [name, setName] = useState('');
  const [age, setAge] = useState(false);
  const [notTherapy, setNotTherapy] = useState(false);

  const canEnter = name.trim().length > 0 && age && notTherapy;

  return (
    <Screen
      footer={
        <View style={{ width: '100%', maxWidth: 560 }}>
          <Button
            label={copy.threshold.enter}
            disabled={!canEnter}
            onPress={async () => {
              await completeThreshold({
                name: name.trim(),
                over18: true,
                acceptedNotTherapy: true,
              });
              router.replace('/');
            }}
          />
        </View>
      }
    >
      <Text style={styles.kicker}>{copy.threshold.kicker}</Text>
      <Text style={styles.title}>{copy.threshold.title}</Text>
      <Text style={styles.lead}>{copy.threshold.lead}</Text>
      <Text style={styles.humour}>{copy.threshold.humour}</Text>

      {copy.threshold.truths.map((item) => (
        <Text key={item} style={styles.truth}>
          {item}
        </Text>
      ))}

      <Field
        label={copy.threshold.nameLabel}
        value={name}
        onChangeText={setName}
        placeholder={copy.threshold.nameHint}
        autoCapitalize="words"
      />

      <Check label={copy.threshold.age} on={age} onToggle={() => setAge((v) => !v)} />
      <Check label={copy.threshold.notTherapy} on={notTherapy} onToggle={() => setNotTherapy((v) => !v)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: {
    ...type.label,
    marginTop: space.lg,
  },
  title: {
    ...type.display,
    marginTop: space.sm,
    marginBottom: space.md,
  },
  lead: {
    ...type.body,
    marginBottom: space.md,
  },
  humour: {
    ...type.dim,
    fontStyle: 'italic',
    marginBottom: space.xl,
  },
  truth: {
    ...type.dim,
    marginBottom: space.md,
    paddingLeft: space.md,
    borderLeftWidth: 1,
    borderLeftColor: color.ember,
  },
  check: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginBottom: space.md,
  },
  box: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderColor: color.line,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
  },
  boxOn: {
    borderColor: color.ember,
    backgroundColor: color.fieldRaised,
  },
  mark: {
    color: color.ember,
    fontSize: 16,
    lineHeight: 18,
  },
  checkLabel: {
    ...type.body,
    flex: 1,
  },
});
