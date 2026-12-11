import { createContext, useContext } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type TextProps, type ViewStyle } from 'react-native';

export const light = {
  bg: '#fcfbf7', surface: '#fffefa', text: '#243c31', muted: '#5d7065', line: '#dce3d5',
  accent: '#397528', selected: '#e7f4d4', button: '#c1ed75', buttonText: '#24451b',
  colors: ['#edf7df', '#eee8fc', '#e5f1fc', '#fff0e4'],
  inks: ['#426f29', '#7555ac', '#326d9d', '#a45b31'],
};
export const night: typeof light = {
  ...light, bg: '#1c1d1f', surface: '#27282b', text: '#f2f3f4', muted: '#bfc2c7', line: '#44464a',
  accent: '#c1ed75', selected: '#353c30', colors: ['#303a30', '#38334e', '#243f4b', '#493b2e'],
  inks: ['#c3e89b', '#d2bef5', '#abd4f5', '#f2c39c'],
};
export const Theme = createContext(light);
export const useTheme = () => useContext(Theme);

const icons = {
  home: require('../assets/home.png'), archive: require('../assets/archive.png'),
  book: require('../assets/book.png'), sun: require('../assets/sun.png'), moon: require('../assets/moon.png'),
  search: require('../assets/search.png'), file: require('../assets/file.png'), arrow: require('../assets/arrow.png'),
  back: require('../assets/back.png'),
};
export function Icon({ name, color, size = 20 }: { name: keyof typeof icons; color: string; size?: number }) {
  return <Image accessible={false} source={icons[name]} style={{ width: size, height: size, tintColor: color }} />;
}
export function Label({ style, ...props }: TextProps) {
  const theme = useTheme();
  return <Text {...props} style={[{ color: theme.text, fontSize: 16 }, style]} />;
}
export function Action({ title, onPress, secondary = false, disabled = false }: {
  title: string; onPress: () => void; secondary?: boolean; disabled?: boolean;
}) {
  const t = useTheme();
  return <Pressable accessibilityRole="button" disabled={disabled} accessibilityState={{ disabled }} onPress={onPress}
    style={({ pressed }) => [s.action, { backgroundColor: secondary ? t.selected : t.button, opacity: disabled ? 0.4 : pressed ? 0.75 : 1 }]}>
    <Label style={{ fontWeight: '800', color: secondary ? t.accent : t.buttonText }}>{title}</Label>
  </Pressable>;
}
export function ColorTile({ grade, children, style }: { grade: string; children: React.ReactNode; style?: ViewStyle }) {
  const t = useTheme();
  return <View style={[s.tile, { backgroundColor: t.colors[tintIndex(grade)] }, style]}>{children}</View>;
}
export const tintIndex = (grade: string) => (12 - Number(grade.split(' ')[1])) % 4;
export const s = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: 20, gap: 14, paddingBottom: 32, maxWidth: 720, width: '100%', alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  title: { fontSize: 34, fontWeight: '900', letterSpacing: -1.4 },
  heading: { fontSize: 23, fontWeight: '900', letterSpacing: -0.7 },
  body: { fontSize: 15, lineHeight: 23 },
  small: { fontSize: 13, fontWeight: '600' },
  card: { borderRadius: 18, borderWidth: 1.5, borderBottomWidth: 3, padding: 16 },
  action: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 17, minHeight: 46, borderRadius: 13 },
  tile: { alignItems: 'center', justifyContent: 'center', width: 42, height: 46, borderRadius: 12 },
});
