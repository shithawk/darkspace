import { copy } from '@/content/copy';
import { color, type } from '@/design/theme';
import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

function Label({ text, focused }: { text: string; focused: boolean }) {
  return <Text style={[styles.label, focused && styles.on]}>{text}</Text>;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.bar,
        tabBarActiveTintColor: color.ember,
        tabBarInactiveTintColor: color.iron,
        tabBarShowLabel: true,
          tabBarIcon: () => null,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarLabel: ({ focused }) => <Label text="Today" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Journal',
          tabBarLabel: ({ focused }) => <Label text="Journal" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="practices"
        options={{
          title: 'Practice',
          tabBarLabel: ({ focused }) => <Label text="Practice" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="circles"
        options={{
          title: 'Circles',
          tabBarLabel: ({ focused }) => <Label text={copy.circles.kicker} focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: color.void,
    borderTopColor: color.line,
    height: 64,
    paddingTop: 8,
    paddingBottom: 10,
  },
  label: {
    ...type.small,
    color: color.iron,
    letterSpacing: 0.6,
  },
  on: {
    color: color.ember,
  },
});
