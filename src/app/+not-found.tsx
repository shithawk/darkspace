import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { color, type } from '@/design/theme';
import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

export default function NotFound() {
  const router = useRouter();
  return (
    <Screen>
      <Text style={styles.title}>This room is empty.</Text>
      <Text style={styles.body}>The path does not exist. Back to Today.</Text>
      <Button label="Today" onPress={() => router.replace('/')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    ...type.title,
    marginTop: 48,
    marginBottom: 12,
    color: color.bone,
  },
  body: {
    ...type.dim,
    marginBottom: 24,
  },
});
