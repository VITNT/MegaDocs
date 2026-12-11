import { useState } from 'react';
import { ActivityIndicator, Keyboard, Modal, Pressable, StatusBar, TextInput, View, type NativeSyntheticEvent, type ViewProps } from 'react-native';
import { requireNativeView } from 'expo';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Entry } from './Library';
import { Action, Icon, Label, s, useTheme } from './ui';

type ReaderState = { pages?: number; index?: number; error?: string; progress?: number };
const PdfView = requireNativeView<ViewProps & {
  source: string; pageIndex: number; onReaderState: (event: NativeSyntheticEvent<ReaderState>) => void;
}>('MegaDocsPdf');

export default function Reader({ item, close, dark }: { item: Entry; close: () => void; dark: boolean }) {
  const t = useTheme();
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(-1);
  const [pages, setPages] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [jump, setJump] = useState('');
  const [editing, setEditing] = useState(false);
  const ready = pages > 0 && shown === index && !error;
  const pageInput = jump.trim();
  const destination = Number(pageInput);
  const canJump = /^\d+$/.test(pageInput) && destination >= 1 && destination <= pages;

  function goToPage() {
    if (!canJump) return;
    setIndex(destination - 1);
    setEditing(false);
    Keyboard.dismiss();
  }
  function retry() {
    setError(''); setProgress(0); setPages(0); setIndex(0); setShown(-1); setAttempt(attempt + 1);
  }
  return <Modal visible onRequestClose={close} statusBarTranslucent navigationBarTranslucent>
    <SafeAreaProvider><SafeAreaView style={[s.fill, { backgroundColor: t.bg }]}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
      <View style={[s.row, { padding: 12, borderBottomWidth: 1, borderColor: t.line, backgroundColor: t.surface }]}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Back to library" style={{ padding: 12 }}><Icon name="back" color={t.text} /></Pressable>
        <View style={s.fill}><Label style={{ fontWeight: '800' }} numberOfLines={2}>{item.title}</Label>
          <Label style={[s.small, { color: t.muted }]}>{item.grade} · {item.subject}</Label></View>
      </View>
      {editing && <View style={[s.row, { padding: 12 }]}>
        <TextInput accessibilityLabel={'Page number from 1 to ' + pages} autoFocus value={jump} onChangeText={setJump} keyboardType="number-pad"
          returnKeyType="go" onSubmitEditing={goToPage} placeholder={'1–' + pages} placeholderTextColor={t.muted}
          style={[s.fill, { color: t.text, borderBottomWidth: 1, borderColor: t.accent, minHeight: 44 }]} />
        <Action title="Go" disabled={!canJump} onPress={goToPage} />
        <Action title="Cancel" secondary onPress={() => { setEditing(false); Keyboard.dismiss(); }} />
      </View>}
      <View style={[s.fill, { backgroundColor: '#454943' }]}>
        <PdfView key={attempt} style={s.fill} source={encodeURI(item.href)} pageIndex={index}
          onReaderState={({ nativeEvent }) => {
            if (nativeEvent.error) setError(nativeEvent.error);
            if (nativeEvent.progress !== undefined) setProgress(nativeEvent.progress);
            if (nativeEvent.pages && nativeEvent.index !== undefined) { setPages(nativeEvent.pages); setShown(nativeEvent.index); }
          }} />
        {!ready && <View style={{ position: 'absolute', inset: 0, justifyContent: 'center', alignItems: 'center', gap: 12, padding: 24, backgroundColor: t.bg }}>
          {error ? <><Label style={{ textAlign: 'center' }}>{error}</Label><Action title="Try again" onPress={retry} /></> :
            <><ActivityIndicator color={t.accent} /><Label accessibilityLiveRegion="polite">{pages ? 'Opening page…' : progress ? 'Downloading PDF… ' + progress + '%' : 'Opening PDF…'}</Label></>}
        </View>}
      </View>
      {pages > 0 && !error && !editing && <View style={[s.between, { padding: 12 }]}>
          <Action title="Previous" secondary disabled={!ready || index === 0} onPress={() => setIndex(index - 1)} />
          <Pressable accessibilityRole="button" accessibilityLabel={'Page ' + (index + 1) + ' of ' + pages + '. Jump to page'} onPress={() => { setJump(''); setEditing(true); }}
            style={{ flexShrink: 1, paddingVertical: 12 }}><Label style={{ fontWeight: '700', textAlign: 'center' }}>{index + 1} / {pages}</Label></Pressable>
          <Action title="Next" secondary disabled={!ready || index >= pages - 1} onPress={() => setIndex(index + 1)} />
      </View>}
    </SafeAreaView></SafeAreaProvider>
  </Modal>;
}
