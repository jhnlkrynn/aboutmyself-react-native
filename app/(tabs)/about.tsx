import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PURPLE, PURPLE_BORDER, PURPLE_SOFT, useTheme } from './Themecontext';

const ICON_BLUE  = '#007AFF';
const ICON_GREEN = '#34C759';
const ICON_AMBER = '#FF9500';
const ICON_RED   = '#FF3B30';

const entries = [
  { id: '01', icon: 'person-circle' as const,  color: ICON_BLUE,  label: 'Identity',   title: 'Who I Am',       body: 'IT student with a strong passion for software engineering and mobile application development.' },
  { id: '02', icon: 'construct' as const,       color: ICON_AMBER, label: 'Experience', title: 'What I Build',   body: 'Java applications, relational database systems, and cross-platform React Native mobile apps.' },
  { id: '03', icon: 'trophy' as const,          color: '#FF9F0A',  label: 'Philosophy', title: 'What Drives Me', body: 'Continuous learning and solving real-world challenges through clean, scalable technology.' },
  { id: '04', icon: 'heart' as const,           color: ICON_RED,   label: 'Values',     title: 'How I Work',     body: 'Clean code, strong documentation, and collaborative agile development workflows.' },
];

export default function AboutScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerSub, { color: colors.muted }]}>PERSONNEL FILE · JLR-2025</Text>
        <Text style={[styles.headerTitle, { color: PURPLE }]}>ABOUT ME</Text>
      </View>

      <View style={styles.body}>
        {entries.map((e, i) => (
          <View key={i} style={styles.entry}>
            {/* Track */}
            <View style={styles.track}>
              <View style={[styles.trackDot, { backgroundColor: e.color }]} />
              {i < entries.length - 1 && <View style={[styles.trackLine, { backgroundColor: colors.border }]} />}
            </View>

            {/* Card */}
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderLeftColor: PURPLE }]}>
              <View style={styles.cardHead}>
                <Text style={[styles.entryId, { color: PURPLE }]}>{e.id}</Text>
                <View style={[styles.chip, { borderColor: PURPLE_BORDER, backgroundColor: PURPLE_SOFT }]}>
                  <Ionicons name={e.icon} size={11} color={PURPLE} style={{ marginRight: 4 }} />
                  <Text style={[styles.chipText, { color: PURPLE }]}>{e.label.toUpperCase()}</Text>
                </View>
              </View>
              <Text style={[styles.cardTitle, { color: colors.text }]}>{e.title}</Text>
              <Text style={[styles.cardBody, { color: colors.textSub }]}>{e.body}</Text>
            </View>
          </View>
        ))}

        {/* Education */}
        <View style={[styles.eduCard, { backgroundColor: PURPLE_SOFT, borderColor: PURPLE_BORDER }]}>
          <View style={styles.eduRow}>
            <Ionicons name="school" size={22} color={ICON_AMBER} />
            <Text style={[styles.eduLabel, { color: PURPLE }]}>EDUCATION · ACTIVE ENROLLMENT</Text>
          </View>
          <Text style={[styles.eduDegree, { color: PURPLE }]}>BS Information Technology</Text>
          <View style={styles.pillRow}>
            <View style={[styles.pill, { borderColor: PURPLE_BORDER, backgroundColor: colors.bg }]}>
              <Text style={[styles.pillText, { color: PURPLE }]}>3rd Year</Text>
            </View>
            <View style={[styles.pill, { borderColor: PURPLE_BORDER, backgroundColor: colors.bg }]}>
              <Text style={[styles.pillText, { color: PURPLE }]}>In Progress</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ height: 28 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 24,
    paddingTop: 32,
    borderBottomWidth: 1,
  },
  headerSub: { fontSize: 10, letterSpacing: 2.5, fontWeight: '600', marginBottom: 6 },
  headerTitle: { fontSize: 28, fontWeight: '800', letterSpacing: 2 },

  body: { padding: 16, paddingTop: 24 },

  entry: { flexDirection: 'row', marginBottom: 4 },
  track: { alignItems: 'center', width: 22, marginRight: 12, paddingTop: 6 },
  trackDot: { width: 10, height: 10, borderRadius: 5 },
  trackLine: { width: 1.5, flex: 1, marginTop: 4, minHeight: 20 },

  card: {
    flex: 1,
    borderWidth: 1,
    borderLeftWidth: 3,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  entryId: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  chip: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 },
  chipText: { fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  cardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 5 },
  cardBody: { fontSize: 13, lineHeight: 20 },

  eduCard: { borderWidth: 1, borderRadius: 12, padding: 18, marginTop: 8 },
  eduRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  eduLabel: { fontSize: 9, letterSpacing: 2, fontWeight: '700', marginLeft: 8 },
  eduDegree: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  pillRow: { flexDirection: 'row', gap: 8 },
  pill: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 5 },
  pillText: { fontSize: 11, fontWeight: '700' },
});