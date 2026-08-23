import { color, space, type } from '@/design/theme';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  label: string;
  value: number;
  words: readonly string[];
  onChange: (value: number) => void;
};

export function Scale({ label, value, words, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.head}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.word}>{words[value - 1]}</Text>
      </View>
      <View style={styles.row}>
        {[1, 2, 3, 4, 5].map((n) => {
          const active = n === value;
          return (
            <Pressable
              key={n}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => onChange(n)}
              style={[styles.tick, active && styles.tickOn]}
            >
              <Text style={[styles.n, active && styles.nOn]}>{n}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: space.sm,
    marginBottom: space.lg,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  label: {
    ...type.label,
  },
  word: {
    ...type.dim,
    color: color.bone,
  },
  row: {
    flexDirection: 'row',
    gap: space.sm,
  },
  tick: {
    flex: 1,
    borderWidth: 1,
    borderColor: color.line,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 2,
  },
  tickOn: {
    borderColor: color.ember,
    backgroundColor: color.fieldRaised,
  },
  n: {
    ...type.body,
    color: color.boneDim,
  },
  nOn: {
    color: color.ember,
  },
});
