import { Image, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { grades, resources } from '../../src/data/archive';
import { Action, Icon, Label, s, useTheme } from './ui';

const symbols = ['✦', '⚛', '✳', '⚑'];

export default function Home({ openArchive, openJomlery }: { openArchive: (grade?: string) => void; openJomlery: () => void }) {
  const t = useTheme();
  const { width, fontScale } = useWindowDimensions();
  return <ScrollView contentContainerStyle={s.content}>
    <View style={{ paddingVertical: 18, gap: 16 }}>
      <View style={s.between}>
        <Label accessibilityRole="header" style={[s.fill, { fontSize: 39, fontWeight: '900', letterSpacing: -2 }]}>
          Less searching.{'\n'}<Label style={{ fontSize: 39, fontWeight: '900', letterSpacing: -2, color: t.accent }}>More studying.</Label>
        </Label>
        {width / fontScale >= 365 && <Image accessible={false} source={require('../assets/study-book.png')} style={{ width: width > 500 ? 115 : 68, height: width > 500 ? 115 : 68 }} />}
      </View>
      <Label style={[s.body, { color: t.muted }]}>Your exam notes, together in one place. Find your grade, choose a term, and get straight to revision.</Label>
      <View style={{ alignSelf: 'flex-start' }}><Action title="Explore the archive  →" onPress={() => openArchive()} /></View>
    </View>
    <Label accessibilityRole="header" style={s.heading}>Start with your grade.</Label>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 }}>
      {grades.map((grade, i) => {
        const count = resources.filter(item => item.grade === grade).length;
        return <Pressable key={grade} accessibilityRole="button" onPress={() => openArchive(grade)}
          style={({ pressed }) => [s.card, { width: fontScale > 1.6 ? '100%' : '48.5%', backgroundColor: t.colors[i], borderColor: t.line, opacity: pressed ? 0.72 : 1 }]}>
          <View style={s.between}>
            <Label style={{ fontSize: 26, color: t.inks[i] }}>{symbols[i]}</Label><Icon name="arrow" size={16} color={t.inks[i]} />
          </View>
          <Label style={[s.heading, { marginTop: 9 }]}>{grade}</Label>
          <Label style={[s.small, { color: t.muted }]}>{count} document{count === 1 ? '' : 's'}</Label>
        </Pressable>;
      })}
    </View>
    <Pressable accessibilityRole="button" onPress={openJomlery} style={({ pressed }) => [s.card, s.row,
      { backgroundColor: t.surface, borderColor: t.line, marginTop: 4, opacity: pressed ? 0.72 : 1 }]}>
      <Icon name="book" size={28} color={t.accent} />
      <View style={s.fill}><Label style={s.heading}>Answer Keys</Label><Label style={[s.body, { color: t.muted }]}>Khmer textbook answer keys</Label></View>
      <Icon name="arrow" color={t.accent} />
    </Pressable>
  </ScrollView>;
}
