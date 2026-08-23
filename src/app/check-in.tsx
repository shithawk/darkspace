import { Button } from '@/components/Button';
import { Scale } from '@/components/Scale';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy } from '@/content/copy';
import { space, type } from '@/design/theme';
import { useStore } from '@/store/StoreProvider';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Field } from '@/components/Field';

export default function CheckIn() {
  const { saveCheckIn } = useStore();
  const router = useRouter();
  const [body, setBody] = useState(3);
  const [mind, setMind] = useState(3);
  const [load, setLoad] = useState(3);
  const [note, setNote] = useState('');

  return (
    <Screen
      footer={
        <View style={{ width: '100%', maxWidth: 560 }}>
          <Button
            label={copy.checkIn.save}
            onPress={async () => {
              await saveCheckIn({ body, mind, load, note: note.trim() });
              router.back();
            }}
          />
        </View>
      }
    >
      <TopBar back kicker={copy.checkIn.kicker} title={copy.checkIn.title} />
      <Text style={styles.lead}>{copy.checkIn.lead}</Text>
      <Scale label={copy.checkIn.body} value={body} words={copy.scale.body} onChange={setBody} />
      <Scale label={copy.checkIn.mind} value={mind} words={copy.scale.mind} onChange={setMind} />
      <Scale label={copy.checkIn.load} value={load} words={copy.scale.load} onChange={setLoad} />
      <Field
        label={copy.checkIn.note}
        value={note}
        onChangeText={setNote}
        placeholder="Optional. One line is enough."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.dim,
    marginBottom: space.xl,
  },
});
