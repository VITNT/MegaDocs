import { useState } from 'react';
import { FlatList, Pressable, ScrollView, TextInput, View } from 'react-native';
import { grades, resources, terms } from '../../src/data/archive';
import { jomleryGrades, jomleryResources } from '../../src/data/jomlery';
import { ColorTile, Icon, Label, s, tintIndex, useTheme } from './ui';

export type Catalog = 'Archive' | 'Answer Keys';
export interface Entry {
  grade: string; title: string; type: string; subject: string; description: string; href: string;
  term?: string; filename?: string;
}

function Choices({ options, value, onChange, all }: {
  options: readonly string[]; value?: string; onChange: (value?: string) => void; all: string;
}) {
  const t = useTheme();
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled"
    contentContainerStyle={{ gap: 7 }}>
    {[undefined, ...options].map(option => {
      const active = value === option;
      return <Pressable key={option ?? all} accessibilityRole="button" accessibilityState={{ selected: active }}
        onPress={() => onChange(option)} style={{ borderRadius: 12, borderColor: active ? t.accent : t.line, borderWidth: 1.5,
          justifyContent: 'center', paddingHorizontal: 13, minHeight: 44, backgroundColor: active ? t.selected : t.surface }}>
        <Label style={{ fontSize: 14, fontWeight: '700', color: active ? t.accent : t.muted }}>{option ?? all}</Label>
      </Pressable>;
    })}
  </ScrollView>;
}

export default function Library({ catalog, initialGrade, open }: { catalog: Catalog; initialGrade?: string; open: (item: Entry) => void }) {
  const isArchive = catalog === 'Archive';
  const t = useTheme();
  const [grade, setGrade] = useState(initialGrade);
  const [term, setTerm] = useState<string>();
  const [query, setQuery] = useState('');
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const items: Entry[] = isArchive ? resources : jomleryResources;
  const matches = items.filter(item => {
    if (grade && item.grade !== grade) return false;
    if (term && item.term !== term && item.term !== 'All terms') return false;
    const text = [item.grade, item.title, item.term, item.subject, item.description, item.type, item.filename].join(' ').toLowerCase();
    return words.every(word => text.includes(word));
  });

  return <FlatList data={matches} keyExtractor={item => item.href} keyboardShouldPersistTaps="handled"
    contentContainerStyle={s.content} ListHeaderComponent={<View style={{ gap: 12 }}>
      <View style={[s.card, { backgroundColor: isArchive ? t.colors[0] : t.colors[1], borderColor: t.line }]}>
        <Icon name={isArchive ? 'archive' : 'book'} color={isArchive ? t.inks[0] : t.inks[1]} size={28} />
        <Label accessibilityRole="header" style={[s.title, { marginVertical: 5 }]}>{isArchive ? 'Exam Archive' : 'Answer Keys'}</Label>
        <Label style={[s.body, { color: t.muted }]}>{isArchive ? 'Past exam notes by grade and term.' : 'Khmer textbook answer keys by grade and subject.'}</Label>
      </View>
      <View style={[s.row, { paddingHorizontal: 12, borderWidth: 1.5, borderRadius: 13, borderColor: t.line, backgroundColor: t.surface }]}>
        <Icon name="search" color={t.muted} />
        <TextInput accessibilityLabel={'Search ' + catalog} placeholder="Search documents" placeholderTextColor={t.muted}
          value={query} onChangeText={setQuery} autoCorrect={false} returnKeyType="search"
          style={[s.fill, { color: t.text, fontSize: 16, minHeight: 46 }]} />
        {!!query && <Pressable accessibilityLabel="Clear search" accessibilityRole="button" hitSlop={8} onPress={() => setQuery('')}>
          <Label style={{ color: t.accent, fontWeight: '700' }}>Clear</Label>
        </Pressable>}
      </View>
      <Choices all="All grades" options={isArchive ? grades : jomleryGrades} value={grade} onChange={next => { setGrade(next); setTerm(undefined); }} />
      {isArchive && <Choices all="All terms" options={terms} value={term} onChange={setTerm} />}
      <View style={[s.between, { marginTop: 8 }]}><Label style={s.heading}>Resources</Label>
        <Label accessibilityLiveRegion="polite" style={[s.small, { color: t.muted }]}>{matches.length} document{matches.length === 1 ? '' : 's'}</Label>
      </View>
    </View>}
    renderItem={({ item }) => <Pressable accessibilityRole="button" onPress={() => open(item)}
      style={({ pressed }) => [s.card, { backgroundColor: pressed ? t.selected : t.surface, borderColor: t.line, gap: 9 }]}>
      <View style={s.row}>
        <ColorTile grade={item.grade}><Icon name="file" color={t.inks[tintIndex(item.grade)]} /></ColorTile>
        <View style={s.fill}><Label style={{ fontSize: 17, fontWeight: '800' }}>{item.title}</Label>
          <Label style={[s.small, { color: t.muted }]}>{[item.grade, item.term, item.subject].filter(Boolean).join(' · ')}</Label></View>
      </View>
      <View style={s.between}>
        <Label style={[s.small, { color: t.muted }]}>{item.type}</Label>
        <Label style={{ color: t.accent, fontWeight: '800', fontSize: 14 }}>{item.type === 'PDF' ? 'Read PDF  →' : 'Open Google Docs  ↗'}</Label>
      </View>
    </Pressable>}
    ListEmptyComponent={<View style={[s.card, { borderColor: t.line, backgroundColor: t.surface, gap: 4 }]}>
      <Label style={{ fontWeight: '800' }}>{!words.length && !isArchive && grade === 'Grade 12' ? 'Answer keys coming soon' : 'No documents found'}</Label>
      <Label style={[s.body, { color: t.muted }]}>{words.length ? 'Try another title or subject, or change your filters.' : 'Choose another grade or term to keep browsing.'}</Label>
    </View>} />;
}
