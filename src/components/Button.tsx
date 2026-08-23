import { color, space, type } from '@/design/theme';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'ember' | 'ghost' | 'danger';
  disabled?: boolean;
  style?: ViewStyle;
};

export function Button({ label, onPress, variant = 'ember', disabled, style }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variant === 'ember' && styles.ember,
        variant === 'ghost' && styles.ghost,
        variant === 'danger' && styles.danger,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === 'ghost' && { color: color.bone },
          variant === 'danger' && { color: color.danger },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: space.lg,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  ember: {
    backgroundColor: color.ember,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: color.line,
  },
  danger: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: color.danger,
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.4,
  },
  label: {
    ...type.body,
    fontSize: 16,
    lineHeight: 20,
    color: color.void,
    fontWeight: '600',
  },
});
