import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PURPLE, useTheme } from './Themecontext';

const CYAN   = '#007AFF';
const GREEN  = '#34C759';
const VIOLET = '#7B61FF';
const PINK   = '#FF2D78';

const contacts = [
  {
    icon: 'mail-outline' as const,
    label: 'EMAIL',
    value: 'johnlukereynon@email.com',
    color: CYAN,
    action: () => Linking.openURL('mailto:johnlukereynon@email.com'),
  },
  {
    icon: 'call-outline' as const,
    label: 'PHONE',
    value: '+63 XXX XXX XXXX',
    color: GREEN,
    action: () => Linking.openURL('tel:+63XXXXXXXXXX'),
  },
  {
    icon: 'logo-github' as const,
    label: 'GITHUB',
    value: 'github.com/johnlukereynon',
    color: VIOLET,
    action: () => Linking.openURL('https://github.com/johnlukereynon'),
  },
  {
    icon: 'location-outline' as const,
    label: 'LOCATION',
    value: 'Philippines',
    color: PINK,
    action: null,
  },
];

export default function ContactScreen() {
  const { colors, theme } = useTheme();

  const handleMessage = () => {
    Alert.alert('Transmission Sent', "Your message has been received. I'll respond shortly.", [{ text: 'OK' }]);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerSub, { color: colors.muted }]}>COMMS · CHANNEL OPEN</Text>
        <Text style={[styles.headerTitle, { color: PURPLE }]}>CONTACT</Text>
      </View>

      <View style={styles.body}>

        {/* Status */}
        <View style={[styles.statusCard, { backgroundColor: colors.surface, borderColor: GREEN + '50' }]}>
          <View style={styles.statusLeft}>
            <View style={[styles.pulseDot, { backgroundColor: GREEN }]} />
            <View style={[styles.pulseRing, { borderColor: GREEN + '50' }]} />
          </View>
          <View style={styles.statusRight}>
            <Text style={[styles.statusLabel, { color: GREEN }]}>AVAILABILITY STATUS</Text>
            <Text style={[styles.statusValue, { color: colors.textSub }]}>Open to freelance &amp; internship opportunities</Text>
          </View>
        </View>

        {/* Contact list */}
        <View style={styles.sectionHead}>
          <View style={[styles.accent, { backgroundColor: PURPLE }]} />
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>CONTACT CHANNELS</Text>
        </View>

        {contacts.map((c, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.contactRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
            activeOpacity={c.action ? 0.7 : 1}
            onPress={c.action ?? undefined}
          >
            <View style={[styles.contactIcon, { borderColor: c.color + '40', backgroundColor: c.color + '12' }]}>
              <Ionicons name={c.icon} size={18} color={c.color} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={[styles.contactLabel, { color: c.color }]}>{c.label}</Text>
              <Text style={[styles.contactValue, { color: colors.textSub }]} numberOfLines={1}>{c.value}</Text>
            </View>
            {c.action && (
              <View style={[styles.arrowBox, { borderColor: c.color + '40' }]}>
                <Ionicons name="arrow-forward-outline" size={14} color={c.color} />
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* CTA */}
        <TouchableOpacity
          style={[styles.cta, { backgroundColor: PURPLE }]}
          onPress={handleMessage}
          activeOpacity={0.8}
        >
          <Ionicons name="paper-plane-outline" size={18} color="#fff" style={{ marginRight: 10 }} />
          <Text style={styles.ctaText}>SEND MESSAGE</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={[styles.footer, { color: colors.muted }]}>
          BUILT WITH REACT NATIVE · EXPO · JLR © 2025
        </Text>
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

  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
    marginBottom: 24,
  },
  statusLeft: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  pulseDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: 'absolute',
  },
  pulseRing: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
  },
  statusRight: { flex: 1 },
  statusLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 2, marginBottom: 4 },
  statusValue: { fontSize: 12, lineHeight: 18 },

  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  accent: { width: 3, height: 12, borderRadius: 2, marginRight: 10 },
  sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 2.5 },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    marginBottom: 8,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactInfo: { flex: 1 },
  contactLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 1.5, marginBottom: 3 },
  contactValue: { fontSize: 13, fontWeight: '500' },
  arrowBox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 16,
    marginTop: 8,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2.5,
  },

  footer: {
    fontSize: 9,
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 28,
    fontWeight: '600',
  },
});