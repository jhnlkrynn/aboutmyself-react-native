import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PURPLE, PURPLE_BORDER, PURPLE_SOFT, useTheme } from './Themecontext';

const ICON_BLUE   = '#007AFF';
const ICON_GREEN  = '#34C759';
const ICON_AMBER  = '#FF9500';
const ICON_TEAL   = '#5AC8FA';

export default function HomeScreen() {
  const { theme, colors, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.bg}
      />

      {/* ── HERO ── */}
      <View style={[styles.hero, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
        {/* Theme toggle */}
        <TouchableOpacity
          onPress={toggle}
          style={[styles.themeBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <Ionicons
            name={isDark ? 'sunny-outline' : 'moon-outline'}
            size={17}
            color={PURPLE}
          />
        </TouchableOpacity>

        <View style={[styles.profileRing, { borderColor: PURPLE_BORDER }]}>
          <Image
            source={require('../../assets/images/profile.jpg')}
            style={styles.profileImage}
          />
        </View>

        <Text style={[styles.heroName, { color: colors.text }]}>John Luke Reynon</Text>
        <Text style={[styles.heroRole, { color: colors.muted }]}>BS Information Technology</Text>

        <View style={styles.tagRow}>
          {['Mobile Dev', 'Web Dev', 'Database'].map((t, i) => (
            <View
              key={i}
              style={[
                styles.tag,
                { borderColor: PURPLE_BORDER, backgroundColor: PURPLE_SOFT },
                i === 0 && { backgroundColor: PURPLE, borderColor: PURPLE },
              ]}
            >
              <Text
                style={[
                  styles.tagText,
                  { color: i === 0 ? '#fff' : PURPLE },
                ]}
              >
                {t}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* ── STATS ── */}
      <View style={[styles.statsRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {[
          { val: '4+', label: 'Projects', icon: 'folder-open', color: ICON_BLUE },
          { val: '8+', label: 'Skills',   icon: 'code-slash',  color: ICON_TEAL },
          { val: '3rd', label: 'Year',    icon: 'school',      color: ICON_AMBER },
        ].map((s, i) => (
          <React.Fragment key={i}>
            <View style={styles.statItem}>
              <Ionicons name={s.icon as any} size={20} color={s.color} style={{ marginBottom: 6 }} />
              <Text style={[styles.statVal, { color: PURPLE }]}>{s.val}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{s.label.toUpperCase()}</Text>
            </View>
            {i < 2 && <View style={[styles.statSep, { backgroundColor: colors.border }]} />}
          </React.Fragment>
        ))}
      </View>

      {/* ── OVERVIEW ── */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View style={[styles.accent, { backgroundColor: PURPLE }]} />
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>OVERVIEW</Text>
        </View>

        {[
          { icon: 'rocket',   color: ICON_BLUE,  label: 'Stack',     text: 'React Native · Java · MySQL · TypeScript' },
          { icon: 'school',   color: ICON_AMBER, label: 'Education', text: 'BS Information Technology · Currently enrolled' },
          { icon: 'laptop',   color: ICON_TEAL,  label: 'Focus',     text: 'Mobile Dev · Web Systems · Database Architecture' },
          { icon: 'bulb',     color: ICON_GREEN, label: 'Drive',     text: 'Building innovative, scalable technology solutions' },
        ].map((item, i) => (
          <View key={i} style={[styles.infoRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.infoIconBox, { backgroundColor: colors.surface2 }]}>
              <Ionicons name={item.icon as any} size={20} color={item.color} />
            </View>
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: PURPLE }]}>{item.label.toUpperCase()}</Text>
              <Text style={[styles.infoText, { color: colors.textSub }]}>{item.text}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* ── HIGHLIGHTS ── */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View style={[styles.accent, { backgroundColor: PURPLE }]} />
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>HIGHLIGHTS</Text>
        </View>

        {[
          {
            n: '01',
            icon: 'trophy',
            color: ICON_AMBER,
            title: 'Real-World Deployment',
            desc: 'Academic and decision-support systems built for active production use.',
          },
          {
            n: '02',
            icon: 'people',
            color: ICON_BLUE,
            title: 'Team Collaboration',
            desc: 'Agile workflows, version control, and full project documentation.',
          },
        ].map((h, i) => (
          <View key={i} style={[styles.hlCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.hlLeft, { borderRightColor: colors.border }]}>
              <Text style={[styles.hlNum, { color: colors.muted }]}>{h.n}</Text>
              <Ionicons name={h.icon as any} size={20} color={h.color} />
            </View>
            <View style={styles.hlBody}>
              <Text style={[styles.hlTitle, { color: PURPLE }]}>{h.title}</Text>
              <Text style={[styles.hlDesc, { color: colors.textSub }]}>{h.desc}</Text>
            </View>
            <View style={[styles.hlBar, { backgroundColor: PURPLE }]} />
          </View>
        ))}
      </View>

      <View style={{ height: 28 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  hero: {
    alignItems: 'center',
    paddingTop: 56,
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  themeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileRing: {
    borderWidth: 2.5,
    borderRadius: 72,
    padding: 3,
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  heroName: { fontSize: 24, fontWeight: '800', letterSpacing: 0.5, marginBottom: 4 },
  heroRole: { fontSize: 13, fontWeight: '500', letterSpacing: 0.5, marginBottom: 18 },
  tagRow: { flexDirection: 'row', gap: 8 },
  tag: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  tagText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.3 },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 18,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 22, fontWeight: '800', letterSpacing: 1 },
  statLabel: { fontSize: 9, letterSpacing: 1.5, marginTop: 2, fontWeight: '600' },
  statSep: { width: 1, height: 36 },

  section: { paddingHorizontal: 16, marginTop: 24 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  accent: { width: 3, height: 13, borderRadius: 2, marginRight: 10 },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 2.5 },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    padding: 13,
    marginBottom: 8,
  },
  infoIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 1.5, marginBottom: 3 },
  infoText: { fontSize: 13, lineHeight: 19 },

  hlCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 8,
    overflow: 'hidden',
  },
  hlLeft: {
    paddingHorizontal: 14,
    paddingVertical: 16,
    alignItems: 'center',
    gap: 6,
    borderRightWidth: 1,
  },
  hlNum: { fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  hlBody: { flex: 1, paddingHorizontal: 14, paddingVertical: 12 },
  hlTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  hlDesc: { fontSize: 12, lineHeight: 18 },
  hlBar: { width: 3, alignSelf: 'stretch' },
});