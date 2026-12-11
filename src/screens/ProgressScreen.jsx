import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { IconArrowRight, IconBookOpen, IconCheck } from '../components/Icons';
import { getReadingHistory } from '../services/libraryStorage';
import {
  DEFAULT_SPIRITUAL_REMINDERS,
  loadTodayCompletions,
  loadWeeklyPracticeSummary,
} from '../services/spiritualRoutine';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const formatVisitDate = value => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
};

export const ProgressScreen = ({ navigation }) => {
  const { colors } = useUserPreferences();
  const [history, setHistory] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [weeklySummary, setWeeklySummary] = useState({
    daysActive: 0,
    checkIns: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      getReadingHistory(),
      loadTodayCompletions(),
      loadWeeklyPracticeSummary(),
    ])
      .then(([savedHistory, today, week]) => {
        if (!active) return;
        setHistory(Array.isArray(savedHistory) ? savedHistory : []);
        setCompletions(Array.isArray(today) ? today : []);
        setWeeklySummary(week);
      })
      .catch(loadError => {
        console.error('Unable to load progress history.', loadError);
        if (active) setError('Your progress could not be loaded.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const readingStats = useMemo(() => {
    const angs = new Set(
      history
        .filter(item => item)
        .filter(item => item.pageNumber)
        .map(item => `${item.source || 'G'}-${item.pageNumber}`),
    );
    const banis = new Set(
      history
        .filter(item => item && item.baniId)
        .map(item => String(item.baniId)),
    );
    const days = new Set(
      history
        .filter(item => item)
        .filter(item => item.visitedAt && !Number.isNaN(Date.parse(item.visitedAt)))
        .map(item => new Date(item.visitedAt).toDateString()),
    );
    const routineCompleted = DEFAULT_SPIRITUAL_REMINDERS.filter(item =>
      completions.includes(item.id),
    ).length;
    const journeyCompleted = [1, 2, 3, 4, 5].filter(id =>
      completions.includes(`journey-bani-${id}`),
    ).length;
    return {
      angs: angs.size,
      banis: banis.size,
      days: days.size,
      routineCompleted,
      journeyCompleted,
    };
  }, [history, completions]);

  const openHistoryItem = item => {
    if (item.pageNumber) {
      navigation.navigate('MainTabs', {
        screen: 'ReaderTab',
        params: {
          source: item.source || 'G',
          ang: Number(item.pageNumber),
        },
      });
      return;
    }
    if (item.baniId) {
      navigation.navigate('Nitnem', {
        screen: 'BaniReader',
        params: { baniId: Number(item.baniId) },
      });
    }
  };

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <View style={[styles.iconCircle, { backgroundColor: colors.accentSoft }]}>
            <IconBookOpen size={22} color={colors.accent} />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            Your Paath Progress
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            A summary of reading and practice recorded on this device. Your
            history remains private and offline.
          </Text>
        </View>

        <View style={styles.statsGrid}>
          {[
            { label: 'Angs visited', value: readingStats.angs },
            { label: 'Banis opened', value: readingStats.banis },
            { label: 'Days with reading', value: readingStats.days },
          ].map(item => (
            <View
              key={item.label}
              style={[
                styles.statCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.statValue, { color: colors.accent }]}>
                {loading ? '—' : item.value}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>

        <View
          style={[
            styles.practiceCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Today&apos;s Practice
          </Text>
          <View style={styles.practiceRow}>
            <IconCheck size={17} color={colors.accent} />
            <Text style={[styles.practiceText, { color: colors.textSecondary }]}>
              {loading ? '—' : readingStats.journeyCompleted} of 5 Amritvela
              journey Banis marked complete
            </Text>
          </View>
          <View style={styles.practiceRow}>
            <IconCheck size={17} color={colors.accent} />
            <Text style={[styles.practiceText, { color: colors.textSecondary }]}>
              {loading ? '—' : readingStats.routineCompleted} of{' '}
              {DEFAULT_SPIRITUAL_REMINDERS.length} daily reminder check-ins
              completed
            </Text>
          </View>
          <View style={styles.practiceRow}>
            <IconCheck size={17} color={colors.accent} />
            <Text style={[styles.practiceText, { color: colors.textSecondary }]}>
              {loading ? '—' : weeklySummary.daysActive} of the last 7 days
              practiced · {loading ? '—' : weeklySummary.checkIns} check-ins
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('SpiritualRoutine')}
            style={styles.inlineLink}
          >
            <Text style={[styles.inlineLinkText, { color: colors.accent }]}>
              Manage routine
            </Text>
            <IconArrowRight size={15} color={colors.accent} />
          </Pressable>
        </View>

        <View style={styles.historyHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recent Reading
          </Text>
          <Text style={[styles.historyCount, { color: colors.muted }]}>
            {history.length} saved
          </Text>
        </View>

        {loading ? (
          <Text style={[styles.stateText, { color: colors.textSecondary }]}>
            Loading your reading history…
          </Text>
        ) : history.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No reading history yet
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Open an Ang or Bani to begin keeping a local reading history.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                navigation.navigate('MainTabs', { screen: 'ReaderTab' })
              }
              style={[styles.openButton, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.openButtonText, { color: colors.onPrimary }]}>
                Open Gurbani Reader
              </Text>
            </Pressable>
          </View>
        ) : (
          history.map(item => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => openHistoryItem(item)}
              style={({ pressed }) => [
                styles.historyItem,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <IconBookOpen size={19} color={colors.accent} />
              <View style={styles.historyText}>
                <Text
                  numberOfLines={1}
                  style={[styles.historyTitle, { color: colors.text }]}
                >
                  {item.title || item.baniTitle || 'Saved reading'}
                </Text>
                <Text style={[styles.historySubtitle, { color: colors.muted }]}>
                  {formatVisitDate(item.visitedAt)}
                </Text>
              </View>
              <IconArrowRight size={16} color={colors.accent} />
            </Pressable>
          ))
        )}

        {Boolean(error) && (
          <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
            {error}
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: SPACING.base, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  intro: { gap: SPACING.sm },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: FONTS.editorialSemiBold, fontSize: 24 },
  subtitle: { fontFamily: FONTS.uiRegular, fontSize: 13, lineHeight: 20 },
  statsGrid: { flexDirection: 'row', gap: SPACING.sm },
  statCard: {
    flex: 1,
    minHeight: 84,
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  statValue: { fontFamily: FONTS.editorialSemiBold, fontSize: 23 },
  statLabel: { fontFamily: FONTS.uiRegular, fontSize: 10, textAlign: 'center' },
  practiceCard: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.base,
    gap: SPACING.md,
  },
  sectionTitle: { fontFamily: FONTS.editorialSemiBold, fontSize: 18 },
  practiceRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm },
  practiceText: { flex: 1, fontFamily: FONTS.uiRegular, fontSize: 12, lineHeight: 18 },
  inlineLink: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  inlineLinkText: { fontFamily: FONTS.uiSemiBold, fontSize: 12 },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
  },
  historyCount: { fontFamily: FONTS.uiRegular, fontSize: 11 },
  stateText: { fontFamily: FONTS.uiRegular, fontSize: 13, paddingVertical: SPACING.lg },
  emptyCard: { borderWidth: 1, borderRadius: RADII.lg, padding: SPACING.lg, gap: SPACING.sm },
  emptyTitle: { fontFamily: FONTS.uiSemiBold, fontSize: 15 },
  emptySubtitle: { fontFamily: FONTS.uiRegular, fontSize: 12, lineHeight: 18 },
  openButton: {
    minHeight: 42,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xs,
  },
  openButtonText: { fontFamily: FONTS.uiSemiBold, fontSize: 12 },
  historyItem: {
    minHeight: 60,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  historyText: { flex: 1, gap: 4 },
  historyTitle: { fontFamily: FONTS.uiMedium, fontSize: 13 },
  historySubtitle: { fontFamily: FONTS.uiRegular, fontSize: 10 },
  error: { fontFamily: FONTS.uiMedium, fontSize: 12 },
});

export default ProgressScreen;
