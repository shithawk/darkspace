import { color, space, type } from '@/design/theme';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & {
  label?: string;
};

export function Field({ label, style, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={color.iron}
        style={[styles.input, rest.multiline && styles.area, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
    marginBottom: space.md,
  },
  label: {
    ...type.label,
  },
  input: {
    ...type.body,
    color: color.bone,
    backgroundColor: color.field,
    borderWidth: 1,
    borderColor: color.line,
    borderRadius: 2,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    minHeight: 48,
  },
  area: {
    minHeight: 180,
    textAlignVertical: 'top',
    paddingTop: space.md,
  },
});
