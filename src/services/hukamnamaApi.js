import { normalizeVerse } from '../utils/gurbani';
import { getOnlineErrorMessage } from '../utils/onlineError';

export const HUKAMNAMA_ENDPOINTS = {
  gurbaniNowToday: 'https://api.gurbaninow.com/v2/hukamnama/today',
  gurbaniNowByDate: 'https://api.gurbaninow.com/v2/hukamnama',
};

export const getAmritsarDateParts = (now = new Date()) => {
  const amritsarDate = new Date(now.getTime() + 330 * 60 * 1000);
  return {
    year: amritsarDate.getUTCFullYear(),
    month: amritsarDate.getUTCMonth() + 1,
    day: amritsarDate.getUTCDate(),
  };
};

const isPayloadForDate = (payload, expectedDate) => {
  const actualDate = payload?.date?.gregorian || {};
  return (
    Number(actualDate.year) === expectedDate.year &&
    Number(actualDate.monthno) === expectedDate.month &&
    Number(actualDate.date) === expectedDate.day
  );
};

const withCacheBuster = url => `${url}?_=${Date.now()}`;

const fetchJsonWithTimeout = async (url, timeoutMs = 9000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
};

const formatDateBlock = dateObj => {
  const greg = dateObj?.gregorian || {};
  const nanaEn = dateObj?.nanakshahi?.english || {};
  const nanaPa = dateObj?.nanakshahi?.punjabi || {};

  const gregorianParts = [
    greg.day,
    greg.month && greg.date
      ? `${greg.month} ${greg.date}`
      : greg.month || greg.date,
    greg.year,
  ].filter(Boolean);

  const nanakshahiEnParts = [
    nanaEn.date,
    nanaEn.month,
    nanaEn.year ? `${nanaEn.year} Nanakshahi` : '',
  ].filter(Boolean);

  const nanakshahiPaParts = [
    nanaPa.day,
    nanaPa.date,
    nanaPa.month,
    nanaPa.year ? `${nanaPa.year} ਨਾਨਕਸ਼ਾਹੀ` : '',
  ].filter(Boolean);

  return {
    gregorianLabel: gregorianParts.join(', '),
    nanakshahiEnglish: nanakshahiEnParts.join(' '),
    nanakshahiPunjabi: nanakshahiPaParts.join(' · '),
  };
};

export const normalizeHukamnamaPayload = (
  rawPayload,
  sourceApi = 'GurbaniNow',
) => {
  if (
    !rawPayload ||
    rawPayload.error ||
    !Array.isArray(rawPayload.hukamnama) ||
    rawPayload.hukamnama.length === 0
  ) {
    throw new Error('Daily Hukamnama payload is unavailable.');
  }

  const info = rawPayload.hukamnamainfo || {};
  const sourceObj = info.source || {};
  const writerObj = info.writer || {};
  const raagObj = info.raag || {};
  const parsedAng = parseInt(info.pageno, 10);
  const ang = !Number.isNaN(parsedAng) && parsedAng > 0 ? parsedAng : null;

  const verses = rawPayload.hukamnama
    .map((item, idx) => {
      const normalized = normalizeVerse(item);
      return {
        ...normalized,
        id: normalized.id || `hukam_${idx}`,
        pageNumber: normalized.pageNumber || (ang ? String(ang) : ''),
        source: 'G',
      };
    })
    .filter(v => Boolean(v.verse));

  if (verses.length === 0) {
    throw new Error('No verses found in daily Hukamnama response.');
  }

  const previewCandidate =
    verses.find(
      (v, idx) =>
        idx > 0 && Number(v.lineNumber || idx + 1) > 1 && v.translation,
    ) ||
    verses.find((v, idx) => idx > 0 && v.translation) ||
    verses.find(v => v.translation) ||
    verses[0];

  const dates = formatDateBlock(rawPayload.date);

  return {
    date: dates,
    ang,
    raag: raagObj.english || raagObj.unicode || '',
    raagUnicode: raagObj.unicode || '',
    writer: writerObj.english || writerObj.unicode || '',
    writerUnicode: writerObj.unicode || '',
    sourceName: sourceObj.english || 'Sri Guru Granth Sahib Ji',
    shabadId: Array.isArray(info.shabadid)
      ? info.shabadid[0] || ''
      : info.shabadid || '',
    lineCount: verses.length,
    sourceApi,
    verses,
    previewVerse: previewCandidate
      ? {
          verse: previewCandidate.verse,
          translation: previewCandidate.translation,
        }
      : null,
  };
};

/**
 * Fetches today's Sri Harmandir Sahib Daily Hukamnama online only.
 * The mobile workspace has no implemented backend Hukamnama route, so it
 * uses the verified GurbaniNow endpoint directly.
 */
export const fetchTodayHukamnama = async () => {
  try {
    const expectedDate = getAmritsarDateParts();
    let gurbaniNowJson = await fetchJsonWithTimeout(
      withCacheBuster(HUKAMNAMA_ENDPOINTS.gurbaniNowToday),
    );

    if (!isPayloadForDate(gurbaniNowJson, expectedDate)) {
      const datedEndpoint = [
        HUKAMNAMA_ENDPOINTS.gurbaniNowByDate,
        expectedDate.year,
        expectedDate.month,
        expectedDate.day,
      ].join('/');
      gurbaniNowJson = await fetchJsonWithTimeout(
        withCacheBuster(datedEndpoint),
      );
    }

    if (!isPayloadForDate(gurbaniNowJson, expectedDate)) {
      throw new Error(
        'Today’s Hukamnama is not available from the source yet.',
      );
    }

    return normalizeHukamnamaPayload(gurbaniNowJson, 'GurbaniNow API');
  } catch (err) {
    throw new Error(
      getOnlineErrorMessage(
        err,
        'Unable to load today’s Hukamnama. Please retry.',
      ),
    );
  }
};

export default {
  HUKAMNAMA_ENDPOINTS,
  getAmritsarDateParts,
  normalizeHukamnamaPayload,
  fetchTodayHukamnama,
};
