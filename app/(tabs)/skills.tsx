import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PURPLE, PURPLE_BORDER, useTheme } from './Themecontext';

const categories = [
  {
    label: 'Languages',
    catIcon: 'code-slash' as const,
    catColor: '#007AFF',
    skills: [
      { name: 'Java',       icon: 'cafe' as const,           color: '#E76F00' },
      { name: 'TypeScript', icon: 'logo-javascript' as const, color: '#3178C6' },
      { name: 'HTML',       icon: 'globe' as const,           color: '#E44D26' },
      { name: 'CSS',        icon: 'color-palette' as const,   color: '#264DE4' },
    ],
  },
  {
    label: 'Frameworks',
    catIcon: 'layers' as const,
    catColor: '#5AC8FA',
    skills: [
      { name: 'React Native', icon: 'phone-portrait' as const, color: '#61DAFB' },
      { name: 'Expo',         icon: 'rocket' as const,         color: '#6C47FF' },
    ],
  },
  {
    label: 'Database',
    catIcon: 'server' as const,
    catColor: '#34C759',
    skills: [
      { name: 'MySQL', icon: 'server' as const, color: '#00758F' },
    ],
  },
  {
    label: 'Tools',
    catIcon: 'construct' as const,
    catColor: '#FF9500',
    skills: [
      { name: 'GitHub', icon: 'logo-github' as const, color: '#181717' },
    ],
  },
];

export default function SkillsScreen() {
  const { colors, theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerSub, { color: colors.muted }]}>CAPABILITIES · STACK</Text>
        <Text style={[styles.headerTitle, { color: PURPLE }]}>SKILLS</Text>
      </View>

      <View style={styles.body}>
        {categories.map((cat, ci) => (
          <View key={ci} style={styles.catBlock}>
            {/* Category header */}
            <View style={styles.catHead}>
              <View style={[styles.catIconBox, { backgroundColor: colors.surface2 }]}>
                <Ionicons name={cat.catIcon} size={14} color={cat.catColor} />
              </View>
              <Text style={[styles.catLabel, { color: PURPLE }]}>{cat.label.toUpperCase()}</Text>
              <View style={[styles.catDivider, { backgroundColor: colors.border }]} />
            </View>

            {/* Skill grid */}
            <View style={styles.skillGrid}>
              {cat.skills.map((s, si) => (
                <View key={si} style={[styles.skillCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <View style={[styles.iconRing, {
                    backgroundColor: colors.surface2,
                    borderColor: PURPLE_BORDER,
                  }]}>
                    <Ionicons
                      name={s.icon}
                      size={28}
                      // GitHub icon: invert in dark mode for visibility
                      color={s.name === 'GitHub' && isDark ? '#FFFFFF' : s.color}
                    />
                  </View>
                  <Text style={[styles.skillName, { color: colors.text }]}>{s.name}</Text>
                  <Text style={[styles.skillSub, { color: colors.muted }]}>{cat.label}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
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

  catBlock: { marginBottom: 24 },
  catHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  catIconBox: { width: 26, height: 26, borderRadius: 6, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  catLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 2, marginRight: 10 },
  catDivider: { flex: 1, height: 1 },

  skillGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  skillCard: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
    minWidth: 90,
    flex: 1,
  },
  iconRing: {
    width: 60,
    height: 60,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  skillName: { fontSize: 12, fontWeight: '700', textAlign: 'center', marginBottom: 2 },
  skillSub: { fontSize: 10, fontWeight: '500', letterSpacing: 0.3, textAlign: 'center' },
});