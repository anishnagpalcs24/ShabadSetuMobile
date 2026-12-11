import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, {
  AndroidImportance,
  RepeatFrequency,
  TriggerType,
} from '@notifee/react-native';

const REMINDERS_KEY = 'shabadsetu_spiritual_reminders';
const COMPLETIONS_KEY = 'shabadsetu_spiritual_completions';
const NOTIFICATION_PREFIX = 'shabadsetu-routine-';
const CHANNEL_ID = 'spiritual-reminders';

export const WEEKDAYS = [
  { value: 0, label: 'S' },
  { value: 1, label: 'M' },
  { value: 2, label: 'T' },
  { value: 3, label: 'W' },
  { value: 4, label: 'T' },
  { value: 5, label: 'F' },
  { value: 6, label: 'S' },
];

export const DEFAULT_SPIRITUAL_REMINDERS = [
  {
    id: 'amritvela',
    title: 'Amritvela',
    description: 'Begin your quiet morning practice.',
    time: '04:00',
  },
  {
    id: 'japji-sahib',
    title: 'Japji Sahib',
    description: 'Make space for your morning Nitnem.',
    time: '04:15',
  },
  {
    id: 'rehras-sahib',
    title: 'Rehras Sahib',
    description: 'Pause for evening prayer.',
    time: '18:00',
  },
  {
    id: 'kirtan-sohila',
    title: 'Kirtan Sohila',
    description: 'Close the day with evening prayer.',
    time: '21:00',
  },
  {
    id: 'naam-simran',
    title: 'Naam Simran',
    description: 'Take a quiet moment for remembrance.',
    time: '04:45',
  },
  {
    id: 'wake-up',
    title: 'Wake-up',
    description: 'Set a gentle reminder for the start of your day.',
    time: '03:45',
  },
  {
    id: 'bedtime',
    title: 'Bedtime',
    description: 'Make time to prepare for rest and Kirtan Sohila.',
    time: '21:30',
  },
].map(reminder => ({
  ...reminder,
  enabled: false,
  weekdays: [0, 1, 2, 3, 4, 5, 6],
}));

export const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const isValidReminderTime = value =>
  /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);

export const getNextWeekdayTimestamp = (
  weekday,
  time,
  now = new Date(),
) => {
  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
    throw new Error('Choose a valid weekday for this reminder.');
  }
  if (!isValidReminderTime(time)) {
    throw new Error('Enter a reminder time in 24-hour HH:MM format.');
  }

  const [hours, minutes] = time.split(':').map(Number);
  const next = new Date(now);
  next.setHours(hours, minutes, 0, 0);

  let daysUntil = (weekday - now.getDay() + 7) % 7;
  if (daysUntil === 0 && next.getTime() <= now.getTime()) {
    daysUntil = 7;
  }
  next.setDate(next.getDate() + daysUntil);
  return next.getTime();
};

export const loadSpiritualReminders = async () => {
  const saved = await AsyncStorage.getItem(REMINDERS_KEY);
  if (!saved) return DEFAULT_SPIRITUAL_REMINDERS.map(item => ({ ...item }));

  const parsed = JSON.parse(saved);
  if (
    !Array.isArray(parsed) ||
    parsed.some(
      item =>
        !item ||
        typeof item.id !== 'string' ||
        typeof item.title !== 'string' ||
        typeof item.enabled !== 'boolean' ||
        !Array.isArray(item.weekdays),
    )
  ) {
    throw new Error('Saved spiritual reminders are invalid.');
  }
  const savedIds = new Set(parsed.map(item => item.id));
  return [
    ...parsed,
    ...DEFAULT_SPIRITUAL_REMINDERS.filter(item => !savedIds.has(item.id)).map(
      item => ({ ...item, weekdays: [...item.weekdays] }),
    ),
  ];
};

export const saveSpiritualReminders = reminders =>
  AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));

export const loadTodayCompletions = async (date = new Date()) => {
  const saved = await AsyncStorage.getItem(COMPLETIONS_KEY);
  if (!saved) return [];

  const parsed = JSON.parse(saved);
  const completed = parsed[getLocalDateKey(date)];
  return Array.isArray(completed)
    ? completed.filter(
        id => typeof id === 'string' && !id.startsWith('skipped:'),
      )
    : [];
};

export const loadTodaySkips = async (date = new Date()) => {
  const saved = await AsyncStorage.getItem(COMPLETIONS_KEY);
  if (!saved) return [];

  const parsed = JSON.parse(saved);
  const records = parsed[getLocalDateKey(date)];
  return Array.isArray(records)
    ? records
        .filter(id => typeof id === 'string' && id.startsWith('skipped:'))
        .map(id => id.slice('skipped:'.length))
    : [];
};

export const loadWeeklyPracticeSummary = async (date = new Date()) => {
  const saved = await AsyncStorage.getItem(COMPLETIONS_KEY);
  if (!saved) return { daysActive: 0, checkIns: 0 };

  const records = JSON.parse(saved);
  if (!records || typeof records !== 'object' || Array.isArray(records)) {
    throw new Error('Saved spiritual completion data is invalid.');
  }

  let daysActive = 0;
  let checkIns = 0;
  for (let offset = 0; offset < 7; offset += 1) {
    const day = new Date(date);
    day.setDate(day.getDate() - offset);
    const ids = records[getLocalDateKey(day)];
    const completed = Array.isArray(ids)
      ? ids.filter(id => typeof id === 'string' && !id.startsWith('skipped:'))
      : [];
    if (completed.length > 0) {
      daysActive += 1;
      checkIns += completed.length;
    }
  }
  return { daysActive, checkIns };
};

export const setReminderCompletion = async (
  reminderId,
  completed,
  date = new Date(),
) => {
  const saved = await AsyncStorage.getItem(COMPLETIONS_KEY);
  const records = saved ? JSON.parse(saved) : {};
  const key = getLocalDateKey(date);
  const current = Array.isArray(records[key]) ? records[key] : [];
  const next = current.filter(
    id => id !== reminderId && id !== `skipped:${reminderId}`,
  );
  if (completed) next.push(reminderId);

  records[key] = next;
  await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(records));
  return next.filter(
    id => typeof id === 'string' && !id.startsWith('skipped:'),
  );
};

export const setReminderSkipped = async (
  reminderId,
  skipped,
  date = new Date(),
) => {
  const saved = await AsyncStorage.getItem(COMPLETIONS_KEY);
  const records = saved ? JSON.parse(saved) : {};
  const key = getLocalDateKey(date);
  const current = Array.isArray(records[key]) ? records[key] : [];
  const skipId = `skipped:${reminderId}`;
  const next = current.filter(id => id !== reminderId && id !== skipId);
  if (skipped) next.push(skipId);

  records[key] = next;
  await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(records));
  return {
    completed: next.filter(
      id => typeof id === 'string' && !id.startsWith('skipped:'),
    ),
    skipped: next
      .filter(id => typeof id === 'string' && id.startsWith('skipped:'))
      .map(id => id.slice('skipped:'.length)),
  };
};

export const syncSpiritualNotifications = async reminders => {
  const existing = await notifee.getTriggerNotifications();
  const ownedIds = existing
    .map(item => item.notification?.id)
    .filter(id => id && id.startsWith(NOTIFICATION_PREFIX));
  if (ownedIds.length > 0) {
    await notifee.cancelTriggerNotifications(ownedIds);
  }

  const enabled = reminders.filter(item => item.enabled);
  if (enabled.length === 0) return;

  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Spiritual reminders',
    importance: AndroidImportance.HIGH,
  });

  for (const reminder of enabled) {
    if (!isValidReminderTime(reminder.time)) {
      throw new Error(`Set a valid time for ${reminder.title}.`);
    }
    if (reminder.weekdays.length === 0) {
      throw new Error(`Choose at least one day for ${reminder.title}.`);
    }

    for (const weekday of reminder.weekdays) {
      const id = `${NOTIFICATION_PREFIX}${reminder.id}-${weekday}`;
      await notifee.createTriggerNotification(
        {
          id,
          title: reminder.title,
          body: reminder.description,
          data: {
            reminderId: reminder.id,
            activateAmritvela: 'true',
          },
          android: {
            channelId: CHANNEL_ID,
            pressAction: { id: 'default' },
            color: '#D4A359',
          },
        },
        {
          type: TriggerType.TIMESTAMP,
          timestamp: getNextWeekdayTimestamp(weekday, reminder.time),
          repeatFrequency: RepeatFrequency.WEEKLY,
        },
      );
    }
  }
};
