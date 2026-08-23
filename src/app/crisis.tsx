import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { TopBar } from '@/components/TopBar';
import { copy } from '@/content/copy';
import { color, space, type } from '@/design/theme';
import { openHelpLine, openIasp } from '@/lib/crisis';
import { StyleSheet, Text } from 'react-native';

export default function Crisis() {
  return (
    <Screen>
      <TopBar back kicker={copy.crisis.kicker} title={copy.crisis.title} showHelp={false} />
      <Text style={styles.lead}>{copy.crisis.lead}</Text>
      <Button label={copy.crisis.us} onPress={openHelpLine} style={{ marginBottom: space.md }} />
      <Button label={copy.crisis.iasp} variant="ghost" onPress={openIasp} style={{ marginBottom: space.xl }} />
      <Text style={styles.body}>{copy.crisis.body}</Text>
      <Text style={styles.disclaimer}>{copy.crisis.disclaimer}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.body,
    marginBottom: space.xl,
  },
  body: {
    ...type.body,
    marginBottom: space.lg,
  },
  disclaimer: {
    ...type.dim,
    fontStyle: 'italic',
    color: color.iron,
  },
});
