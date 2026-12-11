import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { IconCheck, IconClock } from '../components/Icons';
import {
  DEFAULT_SPIRITUAL_REMINDERS,
  WEEKDAYS,
  isValidReminderTime,
  loadSpiritualReminders,
  loadTodayCompletions,
  loadTodaySkips,
  saveSpiritualReminders,
  setReminderCompletion,
  setReminderSkipped,
  syncSpiritualNotifications,
} from '../services/spiritualRoutine';
import { FONTS, RADII, SPACING } from '../theme/tokens';

export const SpiritualRoutineScreen = () => {
  const { colors, isDark } = useUserPreferences();
  const [reminders, setReminders] = useState(DEFAULT_SPIRITUAL_REMINDERS);
  const [completedIds, setCompletedIds] = useState([]);
  const [skippedIds, setSkippedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      loadSpiritualReminders(),
      loadTodayCompletions(),
      loadTodaySkips(),
    ])
      .then(([savedReminders, completed, skipped]) => {
        if (!active) return;
        setReminders(savedReminders);
        setCompletedIds(completed);
        setSkippedIds(skipped);
      })
      .catch(loadError => {
        console.error('Unable to load spiritual routine.', loadError);
        if (active) {
          setError('Your routine could not be loaded. Please try again.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateReminder = (id, patch) => {
    setReminders(current =>
      current.map(item => (item.id === id ? { ...item, ...patch } : item)),
    );
    setSavedMessage('');
  };

  const toggleWeekday = (reminder, weekday) => {
    const weekdays = reminder.weekdays.includes(weekday)
      ? reminder.weekdays.filter(day => day !== weekday)
      : [...reminder.weekdays, weekday].sort((a, b) => a - b);
    updateReminder(reminder.id, { weekdays });
  };

  const handleSave = async () => {
    const invalidReminder = reminders.find(
      item =>
        item.enabled &&
        (!isValidReminderTime(item.time) || item.weekdays.length === 0),
    );
    if (invalidReminder) {
      setError(
        isValidReminderTime(invalidReminder.time)
          ? `Choose at least one day for ${invalidReminder.title}.`
          : `Enter a valid 24-hour time for ${invalidReminder.title}.`,
      );
      return;
    }

    setSaving(true);
    setError('');
    setSavedMessage('');
    try {
      if (reminders.some(item => item.enabled)) {
        const permission = await notifee.requestPermission();
        if (
          permission.authorizationStatus === AuthorizationStatus.DENIED
        ) {
          setError(
            'Notifications are disabled. Allow them in device settings to schedule reminders.',
          );
          return;
        }
      }

      await saveSpiritualReminders(reminders);
      await syncSpiritualNotifications(reminders);
      setSavedMessage('Your reminders are saved on this device.');
    } catch (saveError) {
      console.error('Unable to save spiritual reminders.', saveError);
      setError('Reminders could not be scheduled. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCompletion = async (id, completed) => {
    try {
      const next = await setReminderCompletion(id, completed);
      setCompletedIds(next);
      setSkippedIds(current => current.filter(skippedId => skippedId !== id));
    } catch (completionError) {
      console.error('Unable to save routine completion.', completionError);
      setError('Your completion could not be saved. Please try again.');
    }
  };

  const handleSkip = async (id, skipped) => {
    try {
      const next = await setReminderSkipped(id, skipped);
      setCompletedIds(next.completed);
      setSkippedIds(next.skipped);
    } catch (skipError) {
      console.error('Unable to save routine skip.', skipError);
      setError('Your skipped routine could not be saved. Please try again.');
    }
  };

  const completedReminderCount = reminders.filter(reminder =>
    completedIds.includes(reminder.id),
  ).length;

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <View style={[styles.iconCircle, { backgroundColor: colors.accentSoft }]}>
            <IconClock size={20} color={colors.accent} />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            Your daily spiritual routine
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Set local reminders for your practice. Your schedule and daily
            completion check-ins stay on this device and work without internet.
          </Text>
        </View>

        <View
          style={[
            styles.progressCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
            TODAY&apos;S PRACTICE
          </Text>
          <Text style={[styles.progressValue, { color: colors.text }]}>
            {completedReminderCount} of {reminders.length} complete
          </Text>
          <View style={[styles.progressTrack, { backgroundColor: colors.borderSubtle }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.accent,
                  width: `${Math.min(
                    100,
                    (completedReminderCount / Math.max(reminders.length, 1)) * 100,
                  )}%`,
                },
              ]}
            />
          </View>
        </View>

        {loading ? (
          <Text style={[styles.stateText, { color: colors.textSecondary }]}>
            Loading your routine…
          </Text>
        ) : (
          reminders.map(reminder => {
            const completed = completedIds.includes(reminder.id);
            const skipped = skippedIds.includes(reminder.id);
            return (
              <View
                key={reminder.id}
                style={[
                  styles.reminderCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: completed ? colors.accent : colors.border,
                  },
                ]}
              >
                <View style={styles.reminderHeader}>
                  <View style={styles.reminderTitleGroup}>
                    <Text style={[styles.reminderTitle, { color: colors.text }]}>
                      {reminder.title}
                    </Text>
                    <Text
                      style={[
                        styles.reminderDescription,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {reminder.description}
                    </Text>
                  </View>
                  <Switch
                    accessibilityLabel={`Enable ${reminder.title} reminder`}
                    value={reminder.enabled}
                    onValueChange={enabled =>
                      updateReminder(reminder.id, { enabled })
                    }
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor={isDark ? colors.accent : '#FFFFFF'}
                  />
                </View>

                <View style={styles.reminderControls}>
                  <Text style={[styles.controlLabel, { color: colors.muted }]}>
                    TIME
                  </Text>
                  <TextInput
                    accessibilityLabel={`${reminder.title} reminder time`}
                    value={reminder.time}
                    onChangeText={time =>
                      updateReminder(reminder.id, {
                        time: time.replace(/[^0-9:]/g, '').slice(0, 5),
                      })
                    }
                    maxLength={5}
                    keyboardType="numbers-and-punctuation"
                    placeholder="HH:MM"
                    placeholderTextColor={colors.muted}
                    style={[
                      styles.timeInput,
                      {
                        color: colors.text,
                        backgroundColor: colors.surfaceHover,
                        borderColor: isValidReminderTime(reminder.time)
                          ? colors.border
                          : colors.error,
                      },
                    ]}
                  />
                  <Text style={[styles.timeHint, { color: colors.muted }]}>
                    24-hour
                  </Text>
                </View>

                <View style={styles.weekdayBlock}>
                  <Text style={[styles.controlLabel, { color: colors.muted }]}>
                    REPEAT
                  </Text>
                  <View style={styles.weekdays}>
                    {WEEKDAYS.map(day => {
                      const selected = reminder.weekdays.includes(day.value);
                      return (
                        <Pressable
                          key={`${day.value}-${day.label}`}
                          accessibilityRole="button"
                          accessibilityLabel={`${reminder.title} ${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][day.value]}`}
                          accessibilityState={{ selected }}
                          onPress={() => toggleWeekday(reminder, day.value)}
                          style={[
                            styles.weekday,
                            {
                              backgroundColor: selected
                                ? colors.primary
                                : colors.surfaceHover,
                              borderColor: selected
                                ? colors.primary
                                : colors.border,
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.weekdayText,
                              {
                                color: selected
                                  ? colors.onPrimary
                                  : colors.textSecondary,
                              },
                            ]}
                          >
                            {day.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityLabel={`Mark ${reminder.title} ${
                    completed ? 'incomplete' : 'complete'
                  }`}
                  accessibilityState={{ checked: completed }}
                  onPress={() => handleCompletion(reminder.id, !completed)}
                  style={[
                    styles.completeButton,
                    {
                      backgroundColor: completed
                        ? colors.accentSoft
                        : colors.surfaceHover,
                      borderColor: colors.borderSubtle,
                    },
                  ]}
                >
                  <IconCheck
                    size={16}
                    color={completed ? colors.accent : colors.muted}
                  />
                  <Text
                    style={[
                      styles.completeText,
                      { color: completed ? colors.accent : colors.textSecondary },
                    ]}
                  >
                    {completed ? 'Completed today' : 'Mark complete for today'}
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: skipped }}
                  accessibilityLabel={`Skip ${reminder.title} for today`}
                  onPress={() => handleSkip(reminder.id, !skipped)}
                  style={[
                    styles.skipButton,
                    {
                      backgroundColor: skipped
                        ? colors.accentSoft
                        : colors.surface,
                      borderColor: colors.borderSubtle,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.skipText,
                      {
                        color: skipped ? colors.accent : colors.textSecondary,
                      },
                    ]}
                  >
                    {skipped ? 'Skipped today · Undo' : 'Skip today'}
                  </Text>
                </Pressable>
              </View>
            );
          })
        )}

        {Boolean(error) && (
          <Text accessibilityRole="alert" style={[styles.message, { color: colors.error }]}>
            {error}
          </Text>
        )}
        {Boolean(savedMessage) && (
          <Text style={[styles.message, { color: colors.success }]}>
            {savedMessage}
          </Text>
        )}

        <Pressable
          accessibilityRole="button"
          disabled={loading || saving}
          onPress={handleSave}
          style={[
            styles.saveButton,
            {
              backgroundColor: colors.primary,
              opacity: loading || saving ? 0.6 : 1,
            },
          ]}
        >
          <Text style={[styles.saveText, { color: colors.onPrimary }]}>
            {saving ? 'Saving…' : 'Save reminder schedule'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    padding: SPACING.base,
    paddingBottom: SPACING.xxxl,
    gap: SPACING.md,
  },
  intro: { gap: SPACING.sm },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 24,
    lineHeight: 30,
  },
  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    lineHeight: 20,
  },
  progressCard: {
    padding: SPACING.base,
    borderWidth: 1,
    borderRadius: RADII.lg,
    gap: SPACING.sm,
  },
  progressLabel: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 10,
    letterSpacing: 0.7,
  },
  progressValue: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
  },
  progressTrack: {
    height: 6,
    borderRadius: RADII.full,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: RADII.full },
  stateText: {
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
    paddingVertical: SPACING.lg,
  },
  reminderCard: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.base,
    gap: SPACING.md,
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  reminderTitleGroup: { flex: 1, gap: 3 },
  reminderTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 17,
  },
  reminderDescription: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    lineHeight: 17,
  },
  reminderControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  controlLabel: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  timeInput: {
    minWidth: 80,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    textAlign: 'center',
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
  timeHint: {
    fontFamily: FONTS.uiRegular,
    fontSize: 11,
  },
  weekdayBlock: { gap: SPACING.xs },
  weekdays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  weekday: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekdayText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  completeButton: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  completeText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  skipButton: {
    minHeight: 34,
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipText: { fontFamily: FONTS.uiMedium, fontSize: 11 },
  message: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
    lineHeight: 18,
  },
  saveButton: {
    minHeight: 48,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xs,
  },
  saveText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
});

export default SpiritualRoutineScreen;
