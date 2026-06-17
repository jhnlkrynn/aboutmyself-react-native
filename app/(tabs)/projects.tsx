import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PURPLE, useTheme } from './Themecontext';

const CYAN   = '#007AFF';
const VIOLET = '#7B61FF';
const GREEN  = '#34C759';
const AMBER  = '#FF9500';

const projects = [
  {
    id: 'PRJ-001',
    title: 'BakeTrack',
    type: 'Business System',
    desc: 'Bakery sales tracking and reporting with real-time inventory management and revenue dashboards.',
    tech: ['Java', 'MySQL'],
    icon: 'storefront-outline' as const,
    color: AMBER,
    status: 'Deployed',
  },
  {
    id: 'PRJ-002',
    title: 'Barangay Info System',
    type: 'Government Platform',
    desc: 'Household and family information management system designed for local government units.',
    tech: ['Java', 'MySQL'],
    icon: 'business-outline' as const,
    color: GREEN,
    status: 'Deployed',
  },
  {
    id: 'PRJ-003',
    title: 'Student Info System',
    type: 'Academic Platform',
    desc: 'End-to-end academic records, enrollment, subject management, and grade reporting platform.',
    tech: ['Java', 'MySQL'],
    icon: 'school-outline' as const,
    color: CYAN,
    status: 'Deployed',
  },
  {
    id: 'PRJ-004',
    title: 'Rice Yield Predictor',
    type: 'Data Analytics',
    desc: 'Decision-support system using historical weather data and analytics to forecast crop yields.',
    tech: ['TypeScript', 'MySQL'],
    icon: 'analytics-outline' as const,
    color: VIOLET,
    status: 'Deployed',
  },
];

export default function ProjectsScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerSub, { color: colors.muted }]}>PORTFOLIO · {projects.length} BUILDS</Text>
        <Text style={[styles.headerTitle, { color: PURPLE }]}>PROJECTS</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.sectionHead}>
          <View style={[styles.accent, { backgroundColor: PURPLE }]} />
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>FEATURED WORK</Text>
        </View>

        {projects.map((p, i) => (
          <View key={i} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {/* Top bar */}
            <View style={[styles.cardTop, { borderBottomColor: p.color + '20' }]}>
              <View style={[styles.iconBox, { borderColor: p.color + '40', backgroundColor: p.color + '12' }]}>
                <Ionicons name={p.icon} size={18} color={p.color} />
              </View>
              <View style={styles.cardTopMid}>
                <Text style={[styles.projectId, { color: p.color }]}>{p.id}</Text>
                <Text style={[styles.projectType, { color: colors.muted }]}>{p.type.toUpperCase()}</Text>
              </View>
              <View style={[styles.statusChip, { borderColor: GREEN + '50', backgroundColor: GREEN + '12' }]}>
                <View style={[styles.statusDot, { backgroundColor: GREEN }]} />
                <Text style={[styles.statusText, { color: GREEN }]}>{p.status.toUpperCase()}</Text>
              </View>
            </View>

            {/* Body */}
            <View style={styles.cardBody}>
              <Text style={[styles.projectTitle, { color: colors.text }]}>{p.title}</Text>
              <Text style={[styles.projectDesc, { color: colors.textSub }]}>{p.desc}</Text>
              <View style={styles.techRow}>
                {p.tech.map((t, ti) => (
                  <View key={ti} style={[styles.techChip, { borderColor: p.color + '40', backgroundColor: p.color + '08' }]}>
                    <Text style={[styles.techText, { color: p.color }]}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Accent line at bottom */}
            <View style={[styles.cardGlow, { backgroundColor: p.color }]} />
          </View>
        ))}

        {/* GitHub CTA */}
        <TouchableOpacity
          style={[styles.cta, { borderColor: PURPLE + '40', backgroundColor: PURPLE + '08' }]}
          activeOpacity={0.8}
          onPress={() => Linking.openURL('https://github.com/johnlukereynon')}
        >
          <View style={styles.ctaInner}>
            <Ionicons name="logo-github" size={18} color={PURPLE} style={{ marginRight: 10 }} />
            <Text style={[styles.ctaText, { color: PURPLE }]}>VIEW ON GITHUB</Text>
            <Ionicons name="arrow-forward-outline" size={16} color={colors.muted} style={{ marginLeft: 10 }} />
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    padding: 28,
    paddingTop: 32,
    borderBottomWidth: 1,
  },
  headerSub: { fontSize: 10, letterSpacing: 2.5, fontWeight: '600', marginBottom: 8 },
  headerTitle: { fontSize: 28, fontWeight: '800', letterSpacing: 3 },

  body: { padding: 16, paddingTop: 24 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  accent: { width: 3, height: 12, borderRadius: 2, marginRight: 10 },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 2.5 },

  card: {
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cardTopMid: { flex: 1 },
  projectId: { fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 1 },
  projectType: { fontSize: 9, letterSpacing: 1.2, fontWeight: '600' },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusDot: { width: 5, height: 5, borderRadius: 3, marginRight: 5 },
  statusText: { fontSize: 9, fontWeight: '700', letterSpacing: 1 },

  cardBody: { padding: 14 },
  projectTitle: { fontSize: 16, fontWeight: '800', letterSpacing: 0.3, marginBottom: 6 },
  projectDesc: { fontSize: 13, lineHeight: 20, marginBottom: 12 },
  techRow: { flexDirection: 'row', gap: 6 },
  techChip: {
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  techText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.8 },

  cardGlow: { height: 2 },

  cta: {
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 4,
    overflow: 'hidden',
  },
  ctaInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  ctaText: { fontSize: 13, fontWeight: '800', letterSpacing: 2 },
});