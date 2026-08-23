import { copy } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  kicker?: string;
  title?: string;
  back?: boolean;
  showHelp?: boolean;
};

export function TopBar({ kicker, title, back, showHelp = true }: Props) {
  const router = useRouter();
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        {back ? (
          <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={12}>
            <Text style={styles.back}>Back</Text>
          </Pressable>
        ) : (
          <Text style={styles.kicker}>{kicker}</Text>
        )}
        {title ? <Text style={styles.title}>{title}</Text> : null}
      </View>
      {showHelp ? (
        <Pressable accessibilityRole="button" onPress={() => router.push('/crisis')} hitSlop={8}>
          <Text style={styles.help}>{copy.help}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: space.lg,
    gap: space.md,
  },
  left: {
    flex: 1,
    gap: 4,
  },
  kicker: {
    ...type.label,
  },
  title: {
    ...type.title,
    marginTop: 4,
  },
  back: {
    ...type.label,
    color: color.boneDim,
  },
  help: {
    ...type.label,
    color: color.ember,
    paddingTop: 2,
  },
});
