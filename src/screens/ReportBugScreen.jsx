import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { getOfflineDbStats } from '../services/scriptureDb';
import { IconBug, IconCheck, IconClock } from '../components/Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const BUG_REPORTS_KEY = 'shabadsetu_bug_reports';
const SUPPORT_EMAIL = 'support@shabadsetu.org';

const CATEGORIES = [
  'Search / Keyboard',
  'Gurbani Reader',
  'Nitnem / Sundar Gutka',
  'Audio Paath',
  'UI / Theme',
  'Other',
];

export const ReportBugScreen = () => {
  const { colors, resolvedTheme, fontSize } = useUserPreferences();

  const [category, setCategory] = useState(CATEGORIES[0]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [includeDiagnostics, setIncludeDiagnostics] = useState(true);
  const [dbStatsText, setDbStatsText] = useState('Checking offline DB...');
  const [savedReports, setSavedReports] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    getOfflineDbStats()
      .then((rows) => {
        if (!Array.isArray(rows) || rows.length === 0) {
          setDbStatsText('Offline SQLite: 0 sources initialized');
          return;
        }
        const summary = rows
          .map((r) => `${r.source}:${r.max_page}p/${r.count}L`)
          .join(', ');
        setDbStatsText(`Offline SQLite: ${summary}`);
      })
      .catch(() => setDbStatsText('Offline SQLite: unavailable'));

    AsyncStorage.getItem(BUG_REPORTS_KEY)
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setSavedReports(parsed);
        }
      })
      .catch(() => {});
  }, []);

  const buildReportBody = () => {
    const lines = [
      `Category: ${category}`,
      `Summary: ${title.trim() || '(No title)'}`,
      '',
      'Details:',
      description.trim(),
    ];
    if (includeDiagnostics) {
      lines.push(
        '',
        '--- Diagnostics ---',
        'App: ShabadSetu Mobile v1.0 (0.0.1)',
        `Platform: ${Platform.OS} ${Platform.Version}`,
        `Theme: ${resolvedTheme} | Font Size: ${fontSize}`,
        dbStatsText
      );
    }
    return lines.join('\n');
  };

  const persistLocalReport = async () => {
    const entry = {
      id: `bug_${Date.now()}`,
      category,
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...savedReports].slice(0, 15);
    await AsyncStorage.setItem(BUG_REPORTS_KEY, JSON.stringify(next)).catch(
      () => {}
    );
    setSavedReports(next);
  };

  const validateForm = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter both a short summary and steps or description before submitting.'
      );
      return false;
    }
    return true;
  };

  const handleSaveAndShare = async () => {
    if (!validateForm()) return;
    await persistLocalReport();
    const body = buildReportBody();
    try {
      await Share.share({
        title: `[ShabadSetu Bug] ${title.trim()}`,
        message: body,
      });
      setStatusMsg('Report saved locally on this device and ready to share.');
      setTitle('');
      setDescription('');
    } catch {
      setStatusMsg('Report saved locally on this device.');
    }
  };

  const handleSendEmail = async () => {
    if (!validateForm()) return;
    await persistLocalReport();
    const subject = encodeURIComponent(
      `[ShabadSetu Bug - ${category}] ${title.trim()}`
    );
    const body = encodeURIComponent(buildReportBody());
    const url = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        setStatusMsg('Opened email app with report and saved a local copy.');
        setTitle('');
        setDescription('');
      } else {
        setStatusMsg(
          'No email app found on this device. Saved locally — use "Save & Share Report" instead.'
        );
      }
    } catch {
      setStatusMsg(
        'Unable to open email app. Saved locally on this device.'
      );
    }
  };

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerBlock}>
          <View
            style={[styles.badgeGold, { backgroundColor: colors.accentSoft }]}
          >
            <IconBug size={14} color={colors.accent} />
            <Text style={[styles.badgeGoldText, { color: colors.accent }]}>
              FEEDBACK & SUPPORT
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            Report a Bug
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Spot an issue with Gurmukhi text, search, or audio playback? Share
            details below so we can investigate accurately.
          </Text>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            ISSUE AREA
          </Text>
          <View style={styles.chipGrid}>
            {CATEGORIES.map((cat) => {
              const selected = cat === category;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setCategory(cat)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: selected
                        ? colors.primary
                        : colors.surfaceHover,
                      borderColor: selected
                        ? colors.primary
                        : colors.borderSubtle,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color: selected
                          ? colors.onPrimary
                          : colors.textSecondary,
                      },
                    ]}
                  >
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            SHORT SUMMARY
          </Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Verse highlights incorrect line on Ang 12"
            placeholderTextColor={colors.muted}
            style={[
              styles.input,
              {
                backgroundColor: colors.surfaceHover,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
          />

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            WHAT HAPPENED & STEPS TO REPRODUCE
          </Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Describe what you expected vs what happened..."
            placeholderTextColor={colors.muted}
            multiline
            style={[
              styles.input,
              styles.textarea,
              {
                backgroundColor: colors.surfaceHover,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
          />

          <View
            style={[
              styles.diagRow,
              {
                backgroundColor: colors.surfaceHover,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.diagTitle, { color: colors.text }]}>
                Include Device & DB Diagnostics
              </Text>
              <Text style={[styles.diagSub, { color: colors.muted }]}>
                {dbStatsText}
              </Text>
            </View>
            <Switch
              value={includeDiagnostics}
              onValueChange={setIncludeDiagnostics}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={
                resolvedTheme === 'dark' ? colors.accent : '#FFFFFF'
              }
            />
          </View>

          {Boolean(statusMsg) && (
            <View
              style={[
                styles.statusBox,
                {
                  backgroundColor: colors.selectedBg,
                  borderColor: colors.primary,
                },
              ]}
            >
              <IconCheck size={16} color={colors.primary} />
              <Text style={[styles.statusText, { color: colors.primary }]}>
                {statusMsg}
              </Text>
            </View>
          )}

          <View style={styles.actionsCol}>
            <Pressable
              onPress={handleSaveAndShare}
              style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.primaryBtnText, { color: colors.onPrimary }]}>
                Save & Share Report
              </Text>
            </Pressable>

            <Pressable
              onPress={handleSendEmail}
              style={[
                styles.secondaryBtn,
                {
                  backgroundColor: colors.surfaceHover,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.secondaryBtnText, { color: colors.text }]}>
                Send via Email App
              </Text>
            </Pressable>
          </View>
        </View>

        {savedReports.length > 0 && (
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
              RECENT SAVED REPORTS ({savedReports.length})
            </Text>
            {savedReports.slice(0, 5).map((r) => (
              <View
                key={r.id}
                style={[
                  styles.historyItem,
                  { borderTopColor: colors.borderSubtle },
                ]}
              >
                <IconClock size={14} color={colors.accent} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.historyTitle, { color: colors.text }]}>
                    {r.title}
                  </Text>
                  <Text style={[styles.historyMeta, { color: colors.muted }]}>
                    {r.category} •{' '}
                    {new Date(r.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.base,
    paddingBottom: 60,
    gap: SPACING.base,
  },
  headerBlock: {
    gap: SPACING.xs,
  },
  badgeGold: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },
  badgeGoldText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 24,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    lineHeight: 19,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.base,
    gap: SPACING.md,
  },
  fieldLabel: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.full,
    borderWidth: 1,
  },
  chipText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
  },
  textarea: {
    minHeight: 108,
    textAlignVertical: 'top',
  },
  diagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  diagTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },
  diagSub: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11.5,
    marginTop: 2,
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  statusText: {
    flex: 1,
    fontFamily: FONTS.uiMedium,
    fontSize: 12.5,
  },
  actionsCol: {
    gap: SPACING.sm,
  },
  primaryBtn: {
    borderRadius: RADII.md,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
  secondaryBtn: {
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
  },
  historyTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
  },
  historyMeta: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11.5,
  },
});

export default ReportBugScreen;
