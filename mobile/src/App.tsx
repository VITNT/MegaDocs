import { useEffect, useState } from 'react';
import { Alert, BackHandler, Keyboard, Linking, Pressable, StatusBar, View, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Home from './Home';
import Library, { type Catalog, type Entry } from './Library';
import Reader from './Reader';
import { Icon, Label, Theme, light, night, s } from './ui';

const tabs = [
  { name: 'Home', icon: 'home' }, { name: 'Archive', icon: 'archive' }, { name: 'Answer Keys', icon: 'book' },
] as const;

export default function App() {
  const system = useColorScheme();
  const [themeOverride, setThemeOverride] = useState<boolean>();
  const dark = themeOverride ?? (system === 'dark');
  const t = dark ? night : light;
  const [tab, setTab] = useState<'Home' | Catalog>('Home');
  const [initialGrade, setInitialGrade] = useState<string>();
  const [document, setDocument] = useState<Entry>();

  function navigate(next: typeof tab, grade?: string) {
    Keyboard.dismiss();
    setInitialGrade(grade);
    setTab(next);
  }
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (tab === 'Home') return false;
      navigate('Home');
      return true;
    });
    return () => listener.remove();
  }, [tab]);
  function open(item: Entry) {
    Keyboard.dismiss();
    if (item.type === 'PDF') setDocument(item);
    else Linking.openURL(item.href).catch(() => Alert.alert('Couldn’t open Google Docs', 'Open this link on a device with a browser or Google Docs installed.'));
  }

  return <Theme.Provider value={t}><SafeAreaProvider><SafeAreaView style={[s.fill, { backgroundColor: t.bg }]}>
    <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
    <View style={[s.between, { paddingHorizontal: 20, paddingVertical: 8, borderBottomWidth: 1.5, borderColor: t.line, backgroundColor: t.surface }]}>
      <Pressable accessibilityRole="button" accessibilityLabel="MegaDocs home" onPress={() => navigate('Home')} style={[s.row, { minHeight: 44 }]}>
        <View style={{ backgroundColor: t.button, padding: 8, borderRadius: 11, transform: [{ rotate: '-7deg' }] }}>
          <Icon name="book" size={22} color={t.buttonText} /></View>
        <Label style={{ fontSize: 25, fontWeight: '900', letterSpacing: -1.2 }}>MegaDocs<Label style={{ fontSize: 25, color: t.accent }}>.</Label></Label>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={dark ? 'Use light theme' : 'Use dark theme'} onPress={() => setThemeOverride(!dark)}
        style={{ padding: 11, borderWidth: 1.5, borderColor: t.line, borderRadius: 13 }}>
        <Icon name={dark ? 'sun' : 'moon'} color={t.muted} /></Pressable>
    </View>
    <View style={s.fill}>{tab === 'Home' ?
      <Home openArchive={grade => navigate('Archive', grade)} openJomlery={() => navigate('Answer Keys')} /> :
      <Library key={tab} catalog={tab} initialGrade={initialGrade} open={open} />}</View>
    <View accessibilityRole="tablist" style={[s.row, { paddingVertical: 6, paddingHorizontal: 12, borderTopWidth: 1.5, borderColor: t.line, backgroundColor: t.surface }]}>
      {tabs.map(({ name, icon }) => {
        const active = name === tab;
        return <Pressable key={name} accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={() => navigate(name)}
          style={[s.fill, { alignItems: 'center', justifyContent: 'center', gap: 2, minHeight: 50, borderRadius: 14, backgroundColor: active ? t.selected : t.surface }]}>
          <Icon name={icon} color={active ? t.accent : t.muted} />
          <Label style={{ fontSize: 12, fontWeight: '800', color: active ? t.accent : t.muted }}>{name}</Label>
        </Pressable>;
      })}
    </View>
    {document && <Reader item={document} close={() => setDocument(undefined)} dark={dark} />}
  </SafeAreaView></SafeAreaProvider></Theme.Provider>;
}
