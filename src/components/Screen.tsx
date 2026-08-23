import { color, layout, space } from '@/design/theme';
import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
  footer?: ReactNode;
};

export function Screen({ children, footer }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top + space.sm }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.frame}>{children}</View>
      </ScrollView>
      {footer ? <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, space.md) }]}>{footer}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: color.void,
  },
  content: {
    paddingHorizontal: space.lg,
    paddingBottom: space.xxl,
    alignItems: 'center',
  },
  frame: {
    width: '100%',
    maxWidth: layout.maxWidth,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: color.line,
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    backgroundColor: color.void,
    alignItems: 'center',
  },
});
