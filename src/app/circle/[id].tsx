import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { looksLikeCrisis } from '@/lib/crisis';
import { formatWhen } from '@/lib/time';
import { CIRCLE_CAP, useStore } from '@/store/StoreProvider';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CircleRoom() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { circles, profile, postDispatch, leaveCircle, flagDispatch, muteMember } = useStore();
  const circle = circles.find((item) => item.id === id);
  const [text, setText] = useState('');
  const crisis = useMemo(() => looksLikeCrisis(text), [text]);

  if (!circle) {
    return (
      <Screen>
        <TopBar back title="Gone" />
        <Text style={styles.body}>This circle is not on this device.</Text>
      </Screen>
    );
  }

  const visible = circle.dispatches.filter((item) => !circle.muted.includes(item.author));
  const you = profile?.name ?? 'You';

  return (
    <Screen
      footer={
        <View style={{ width: '100%', maxWidth: 560, gap: 10 }}>
          {crisis ? <Text style={styles.banner}>{copy.circles.crisisBanner}</Text> : null}
          <Field
            value={text}
            onChangeText={setText}
            placeholder={copy.circles.placeholder}
            multiline
            style={{ minHeight: 90 }}
          />
          <Button
            label={copy.circles.dispatch}
            disabled={text.trim().length === 0 || circle.members.length > CIRCLE_CAP}
            onPress={async () => {
              await postDispatch(circle.id, text);
              setText('');
            }}
          />
        </View>
      }
    >
      <TopBar back kicker="Circle" title={circle.name} />
      <Text style={styles.meta}>
        {circle.members.length} of {CIRCLE_CAP} · invite {circle.inviteCode}
      </Text>
      <Text style={styles.members}>{circle.members.join(' · ')}</Text>

      {visible.length === 0 ? (
        <Text style={styles.empty}>Quiet. That is allowed. A circle does not need a feed to exist.</Text>
      ) : (
        visible.map((item) => (
          <View key={item.id} style={styles.dispatch}>
            <View style={styles.head}>
              <Text style={styles.author}>{item.author}</Text>
              <Text style={styles.when}>{formatWhen(item.at)}</Text>
            </View>
            <Text style={[styles.body, item.flagged && styles.flagged]}>{item.body}</Text>
            <View style={styles.actions}>
              <Pressable onPress={() => flagDispatch(circle.id, item.id)} hitSlop={8}>
                <Text style={styles.action}>{item.flagged ? 'Flagged' : copy.circles.report}</Text>
              </Pressable>
              {item.author !== you ? (
                <Pressable onPress={() => muteMember(circle.id, item.author)} hitSlop={8}>
                  <Text style={styles.action}>{copy.circles.mute}</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        ))
      )}

      <View style={{ marginTop: space.xl }}>
        <Button
          variant="ghost"
          label={copy.circles.leave}
          onPress={async () => {
            await leaveCircle(circle.id);
            router.replace('/(tabs)/circles');
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  meta: {
    ...type.label,
    marginBottom: space.sm,
  },
  members: {
    ...type.dim,
    marginBottom: space.xl,
  },
  empty: {
    ...type.dim,
    fontStyle: 'italic',
  },
  dispatch: {
    borderTopWidth: 1,
    borderTopColor: color.line,
    paddingVertical: space.md,
    gap: 8,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.md,
  },
  author: {
    ...type.label,
    color: color.bone,
  },
  when: {
    ...type.small,
  },
  body: {
    ...type.body,
  },
  flagged: {
    opacity: 0.55,
  },
  actions: {
    flexDirection: 'row',
    gap: space.lg,
  },
  action: {
    ...type.label,
    color: color.iron,
  },
  banner: {
    ...type.small,
    color: color.danger,
    marginBottom: 4,
  },
});
