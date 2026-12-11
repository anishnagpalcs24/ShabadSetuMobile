import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BackHandler,
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { useReader } from '../context/ReaderContext';
import {
  getAvailableOfflineSources,
  getOfflineRaags,
  searchOfflineScripture,
} from '../services/scriptureDb';
import {
  GRANTH_SOURCES,
  isEnglishSearchType,
  SEARCH_TYPES,
  shouldUseNativeSearchKeyboard,
} from '../utils/sources';
import { PunjabiKeyboard } from '../components/PunjabiKeyboard';
import { removeLastGurmukhiGrapheme } from '../utils/unicodeText';
import { EmptyState, ErrorState, LoadingState } from '../components/StateViews';
import {
  IconArrowRight,
  IconCheck,
  IconClose,
  IconKeyboard,
  IconSearch,
} from '../components/Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

const RESULTS_LIMIT = 25;

export const SearchScreen = ({ navigation, route }) => {
  const {
    colors,
    punjlish,
    punjlishFontSize,
    hindiTransliteration,
    hindiTransliterationFontSize,
  } = useUserPreferences();
  const { navigateToAng } = useReader();

  const incomingQuery = route?.params?.q ?? route?.params?.initialQuery ?? '';
  const rawType = route?.params?.type ?? route?.params?.initialType;
  const parsedParamType =
    rawType !== undefined && rawType !== null && !Number.isNaN(Number(rawType))
      ? Number(rawType)
      : null;

  const derivedInitialType =
    parsedParamType !== null
      ? parsedParamType
      : incomingQuery && /[a-zA-Z]/.test(incomingQuery)
      ? 3
      : 0;

  const [query, setQuery] = useState(incomingQuery);
  const [searchType, setSearchType] = useState(derivedInitialType);
  const [source, setSource] = useState(route?.params?.source || 'G');
  const [ang, setAng] = useState('');
  const [skip, setSkip] = useState(0);

  const [results, setResults] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [showKeyboard, setShowKeyboard] = useState(false);
  const [showSourceModal, setShowSourceModal] = useState(false);
  const [raagOptions, setRaagOptions] = useState([]);
  const [raagOptionsLoading, setRaagOptionsLoading] = useState(false);
  const [raagOptionsError, setRaagOptionsError] = useState('');
  const [availableSources, setAvailableSources] = useState({
    G: { available: true, count: 60555, maxPage: 1430 },
    D: { available: true, count: 67758, maxPage: 1428 },
    B: { available: true, count: 7232, maxPage: 40 },
    N: { available: true, count: 806, maxPage: 65 },
    A: { available: false, count: 0, maxPage: 0 },
  });

  const inputRef = useRef(null);
  const listRef = useRef(null);
  const searchRequestIdRef = useRef(0);

  const loadRaagOptions = useCallback(async () => {
    setRaagOptionsLoading(true);
    setRaagOptionsError('');
    try {
      setRaagOptions(await getOfflineRaags('G'));
    } catch (loadError) {
      console.error('Unable to load the offline Raag index.', loadError);
      setRaagOptionsError('The local Raag index could not be loaded.');
    } finally {
      setRaagOptionsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (searchType !== 8) return;
    loadRaagOptions();
  }, [loadRaagOptions, searchType]);

  // Inspect live SQLite table availability for source filtering
  useEffect(() => {
    let active = true;
    getAvailableOfflineSources()
      .then(availability => {
        if (active && availability && Object.keys(availability).length > 0) {
          setAvailableSources(availability);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Sync incoming navigation params from Home quick search
  useEffect(() => {
    const paramQ = route?.params?.q ?? route?.params?.initialQuery;
    const paramT = route?.params?.type ?? route?.params?.initialType;
    const paramSource = route?.params?.source;

    if (paramQ !== undefined || route?.params?.fromHomeNonce !== undefined) {
      const nextQ = paramQ ?? '';
      let nextType = 0;
      if (
        paramT !== undefined &&
        paramT !== null &&
        !Number.isNaN(Number(paramT))
      ) {
        nextType = Number(paramT);
      } else if (nextQ && /[a-zA-Z]/.test(nextQ)) {
        nextType = 3;
      }

      setQuery(nextQ);
      setSearchType(nextType);
      setSkip(0);

      if (paramSource && availableSources[paramSource]?.available) {
        setSource(paramSource);
      }

      setShowKeyboard(false);
      if (!isEnglishSearchType(nextType)) {
        Keyboard.dismiss();
        inputRef.current?.blur();
      }
    }
  }, [
    route?.params?.q,
    route?.params?.initialQuery,
    route?.params?.type,
    route?.params?.initialType,
    route?.params?.source,
    route?.params?.fromHomeNonce,
    availableSources,
  ]);

  const activeTypeInfo = useMemo(
    () => SEARCH_TYPES.find(t => t.id === searchType) || SEARCH_TYPES[0],
    [searchType],
  );

  const activeSourceInfo = useMemo(
    () => GRANTH_SOURCES.find(s => s.code === source) || GRANTH_SOURCES[0],
    [source],
  );

  const isEnglishSearch = isEnglishSearchType(searchType);

  // Android hardware back closes modals/keyboard cleanly before navigating away
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          if (showSourceModal) {
            setShowSourceModal(false);
            return true;
          }
          if (showKeyboard) {
            setShowKeyboard(false);
            return true;
          }
          return false;
        },
      );
      return () => subscription.remove();
    }, [showSourceModal, showKeyboard]),
  );

  // Debounced offline SQLite search (400ms website parity + stale request guard)
  useEffect(() => {
    const trimmed = (query || '').trim();
    if (!trimmed) {
      searchRequestIdRef.current += 1;
      setResults([]);
      setTotalCount(0);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    const requestId = ++searchRequestIdRef.current;
    setLoading(true);
    setError(null);

    const timer = setTimeout(async () => {
      try {
        const res = await searchOfflineScripture({
          query: trimmed,
          searchType,
          source,
          ang,
          limit: RESULTS_LIMIT,
          offset: skip,
        });
        if (!cancelled && requestId === searchRequestIdRef.current) {
          setResults(res.results || []);
          setTotalCount(res.total || 0);
        }
      } catch (err) {
        if (!cancelled && requestId === searchRequestIdRef.current) {
          setError(
            err?.message || 'Error occurred while searching offline scripture.',
          );
          setResults([]);
          setTotalCount(0);
        }
      } finally {
        if (!cancelled && requestId === searchRequestIdRef.current) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, searchType, source, ang, skip]);

  const handleToggleKeyboard = () => {
    setShowKeyboard(prev => {
      const next = !prev;
      if (next) {
        Keyboard.dismiss();
        inputRef.current?.blur();
      } else if (isEnglishSearch) {
        setTimeout(() => inputRef.current?.focus(), 60);
      }
      return next;
    });
  };

  const handleCloseKeyboard = () => {
    setShowKeyboard(false);
    if (isEnglishSearch) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  };

  const handleKeyboardPress = useCallback(char => {
    setQuery(prev => (prev ? prev + char : char));
    setSkip(0);
  }, []);

  const handleKeyboardBackspace = useCallback(() => {
    setQuery(removeLastGurmukhiGrapheme);
    setSkip(0);
  }, []);

  const handleKeyboardClear = useCallback(() => {
    setQuery('');
    setSkip(0);
  }, []);

  const handleKeyboardSearch = useCallback(() => {
    setShowKeyboard(false);
    Keyboard.dismiss();
    inputRef.current?.blur();
  }, []);

  const handleClearFilters = () => {
    setSearchType(0);
    setSource('G');
    setAng('');
    setSkip(0);
    Keyboard.dismiss();
    inputRef.current?.blur();
  };

  const handleSelectResult = item => {
    const targetSource = item.source || source || 'G';
    const targetPage = parseInt(item.pageNumber, 10) || 1;
    navigateToAng(targetSource, targetPage);
    navigation.navigate('ReaderTab', {
      source: targetSource,
      ang: targetPage,
      highlight: item.id,
      lineno: item.lineNumber,
    });
  };

  const renderSearchHeader = () => (
    <View style={styles.headerWrapper}>
      <View style={styles.pageTitleBlock}>
        <Text style={[styles.pageTitle, { color: colors.text }]}>
          Search Gurbani
        </Text>
        <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>
          Search offline by first letters in Gurmukhi, full words, English
          keywords, or scripture sources.
        </Text>
      </View>

      <View
        style={[
          styles.searchCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View
          style={[
            styles.inputRow,
            {
              backgroundColor: colors.surfaceHover,
              borderColor: showKeyboard ? colors.primary : colors.border,
            },
          ]}
        >
          <Pressable
            onPress={handleToggleKeyboard}
            hitSlop={8}
            accessibilityLabel="Toggle Punjabi Keyboard"
            style={styles.searchIconAdornment}
          >
            <IconSearch size={18} color={colors.accent} />
          </Pressable>

          <TextInput
            ref={inputRef}
            editable={searchType !== 8}
            value={query}
            onChangeText={text => {
              setQuery(text);
              setSkip(0);
            }}
            onPressIn={() => {
              if (!isEnglishSearch && searchType !== 8 && !showKeyboard) {
                Keyboard.dismiss();
                setShowKeyboard(true);
              }
            }}
            onFocus={() => {
              if (!isEnglishSearch && searchType !== 8) {
                Keyboard.dismiss();
                setShowKeyboard(true);
              }
            }}
            showSoftInputOnFocus={shouldUseNativeSearchKeyboard(
              searchType,
              showKeyboard,
            )}
            placeholder={
              searchType === 8 ? 'Choose a Raag below' : activeTypeInfo.placeholder
            }
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              styles.mainInput,
              {
                color: colors.text,
                fontFamily: searchType === 8 ? FONTS.uiRegular : FONTS.gurbaniRegular,
              },
            ]}
          />

          {searchType !== 8 && (
            <Pressable
              onPress={handleToggleKeyboard}
              hitSlop={6}
              accessibilityLabel="Toggle Gurmukhi Keyboard"
              style={[
                styles.iconActionBtn,
                {
                  backgroundColor: showKeyboard ? colors.primary : 'transparent',
                },
              ]}
            >
              <IconKeyboard
                size={18}
                color={showKeyboard ? colors.onPrimary : colors.textSecondary}
              />
            </Pressable>
          )}

          {Boolean(query) && (
            <Pressable
              onPress={() => {
                setQuery('');
                setSkip(0);
              }}
              hitSlop={6}
              accessibilityLabel="Clear search"
              style={styles.iconActionBtn}
            >
              <IconClose size={16} color={colors.muted} />
            </Pressable>
          )}
        </View>

        {showKeyboard && (
          <PunjabiKeyboard
            onKeyPress={handleKeyboardPress}
            onBackspace={handleKeyboardBackspace}
            onClear={handleKeyboardClear}
            onSearch={handleKeyboardSearch}
            onClose={handleCloseKeyboard}
          />
        )}

        <View style={styles.sectionBlock}>
          <Text style={[styles.filterHeading, { color: colors.muted }]}>
            SEARCH TYPE MODE
          </Text>
          <View style={styles.modeGrid}>
            {SEARCH_TYPES.map(t => {
              const isActive = searchType === t.id;
              return (
                <Pressable
                  key={t.id}
                  onPress={() => {
                    const nextIsEnglish = isEnglishSearchType(t.id);
                    setSearchType(t.id);
                    setSkip(0);
                    setShowKeyboard(false);
                    if (nextIsEnglish) {
                      setShowKeyboard(false);
                      setTimeout(() => inputRef.current?.focus(), 80);
                    } else {
                      Keyboard.dismiss();
                      inputRef.current?.blur();
                    }
                  }}
                  style={[
                    styles.modePill,
                    {
                      backgroundColor: isActive
                        ? colors.primary
                        : colors.surfaceHover,
                      borderColor: isActive
                        ? colors.primary
                        : colors.borderSubtle,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.modePillText,
                      {
                        color: isActive
                          ? colors.onPrimary
                          : colors.textSecondary,
                      },
                    ]}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[styles.filtersRow, { borderTopColor: colors.borderSubtle }]}
        >
          <View style={styles.filterGroup}>
            <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>
              Scripture:
            </Text>
            <Pressable
              onPress={() => setShowSourceModal(true)}
              style={[
                styles.pickerBtn,
                {
                  backgroundColor: colors.surfaceHover,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.pickerText, { color: colors.text }]}
              >
                {activeSourceInfo.name} ▾
              </Text>
            </Pressable>
          </View>

          <View style={styles.filterGroup}>
            <Text style={[styles.filterLabel, { color: colors.textSecondary }]}>
              Ang:
            </Text>
            <TextInput
              value={ang}
              onChangeText={val => {
                setAng(val.replace(/[^0-9]/g, ''));
                setSkip(0);
              }}
              keyboardType="number-pad"
              placeholder="Any"
              placeholderTextColor={colors.muted}
              style={[
                styles.angFilterInput,
                {
                  backgroundColor: colors.surfaceHover,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
            />
          </View>

          {(source !== 'G' || Boolean(ang) || searchType !== 0) && (
            <Pressable onPress={handleClearFilters} style={styles.resetBtn}>
              <Text style={[styles.resetText, { color: colors.accent }]}>
                Reset Filters
              </Text>
            </Pressable>
          )}
        </View>
      </View>

      {!loading && !error && query.trim().length > 0 && results.length > 0 && (
        <View style={styles.countHeader}>
          <Text style={[styles.countText, { color: colors.textSecondary }]}>
            Found {totalCount} matching verses
          </Text>
          <Text style={[styles.countText, { color: colors.muted }]}>
            {activeTypeInfo.label}
          </Text>
        </View>
      )}
    </View>
  );

  const renderEmptyOrStatus = () => {
    if (loading) {
      return <LoadingState message="Searching the sacred scripture..." />;
    }
    if (error) {
      return <ErrorState message={error} />;
    }
    if (searchType === 8 && !query.trim()) {
      return (
        <View
          style={[
            styles.raagBrowser,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.readyTitle, { color: colors.text }]}>
            Browse by Raag
          </Text>
          <Text style={[styles.readyText, { color: colors.textSecondary }]}>
            Choose a Raag in the local Sri Guru Granth Sahib Ji index.
          </Text>
          {raagOptionsLoading ? (
            <LoadingState message="Loading Raags from offline scripture…" />
          ) : raagOptionsError ? (
            <Pressable
              accessibilityRole="button"
              onPress={loadRaagOptions}
              style={styles.raagRetry}
            >
              <Text style={[styles.raagRetryText, { color: colors.error }]}>
                {raagOptionsError} Tap to retry.
              </Text>
            </Pressable>
          ) : (
            <View style={styles.raagOptions}>
              {raagOptions.map(raag => (
                <Pressable
                  key={raag}
                  accessibilityRole="button"
                  onPress={() => {
                    setQuery(raag);
                    setSkip(0);
                    setShowKeyboard(false);
                    Keyboard.dismiss();
                  }}
                  style={[
                    styles.raagOption,
                    {
                      backgroundColor: colors.surfaceHover,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text style={[styles.raagOptionText, { color: colors.text }]}>
                    {raag}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      );
    }
    if (!query.trim()) {
      return (
        <View
          style={[
            styles.readyCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <View
            style={[
              styles.readyIconCircle,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            <IconSearch size={26} color={colors.accent} />
          </View>
          <Text style={[styles.readyTitle, { color: colors.text }]}>
            Ready to Search Gurbani
          </Text>
          <Text style={[styles.readyText, { color: colors.textSecondary }]}>
            Type First Letters of any shabad line (e.g. ਸ ਗ or s g), full
            Gurmukhi words, or English translation keywords above.
          </Text>
        </View>
      );
    }
    return (
      <EmptyState
        title={`No verses found for "${query}"`}
        message="Try switching to 'First Letter (Anywhere)', verifying spelling, or broadening your search terms."
        actionLabel="Try First-Letter Anywhere"
        onAction={() => {
          setSearchType(1);
          setSkip(0);
        }}
      />
    );
  };

  const renderFooter = () => {
    if (
      loading ||
      error ||
      totalCount <= RESULTS_LIMIT ||
      results.length === 0
    ) {
      return null;
    }
    const startItem = skip + 1;
    const endItem = Math.min(skip + RESULTS_LIMIT, totalCount);
    const hasPrev = skip > 0;
    const hasNext = skip + RESULTS_LIMIT < totalCount;

    return (
      <View style={styles.paginationRow}>
        <Pressable
          disabled={!hasPrev}
          onPress={() => {
            setSkip(prev => Math.max(prev - RESULTS_LIMIT, 0));
            listRef.current?.scrollToOffset({ offset: 0, animated: true });
          }}
          style={[
            styles.pageBtn,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: hasPrev ? 1 : 0.45,
            },
          ]}
        >
          <Text style={[styles.pageBtnText, { color: colors.text }]}>
            Previous Page
          </Text>
        </Pressable>

        <Text style={[styles.pageSummaryText, { color: colors.muted }]}>
          {startItem}–{endItem} of {totalCount}
        </Text>

        <Pressable
          disabled={!hasNext}
          onPress={() => {
            setSkip(prev => prev + RESULTS_LIMIT);
            listRef.current?.scrollToOffset({ offset: 0, animated: true });
          }}
          style={[
            styles.pageBtn,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: hasNext ? 1 : 0.45,
            },
          ]}
        >
          <Text style={[styles.pageBtnText, { color: colors.text }]}>
            Next Page
          </Text>
        </Pressable>
      </View>
    );
  };

  const renderItem = ({ item }) => (
    <Pressable
      onPress={() => handleSelectResult(item)}
      style={({ pressed }) => [
        styles.resultCard,
        {
          backgroundColor: colors.surface,
          borderColor: pressed ? colors.accent : colors.borderSubtle,
        },
      ]}
    >
      <View style={styles.resultTextCol}>
        <Text style={[styles.resultVerse, { color: colors.scripture }]}>
          {item.verse}
        </Text>
        {punjlish && Boolean(item.transliteration) && (
          <Text
            style={[
              styles.resultTranslit,
              {
                color: colors.textSecondary,
                fontSize: punjlishFontSize,
                lineHeight: Math.round(punjlishFontSize * 1.5),
              },
            ]}
          >
            {item.transliteration}
          </Text>
        )}
        {hindiTransliteration && Boolean(item.hindiTransliteration) && (
          <Text
            style={[
              styles.resultTranslit,
              {
                color: colors.textSecondary,
                fontSize: hindiTransliterationFontSize,
                lineHeight: Math.round(hindiTransliterationFontSize * 1.55),
              },
            ]}
          >
            {item.hindiTransliteration}
          </Text>
        )}
      </View>

      <View style={styles.resultMetaCol}>
        <View
          style={[styles.angBadge, { backgroundColor: colors.surfaceHover }]}
        >
          <Text style={[styles.angBadgeText, { color: colors.primary }]}>
            ਅੰਗ {item.pageNumber || '—'}
          </Text>
        </View>
        <IconArrowRight size={16} color={colors.accent} />
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <FlatList
        ref={listRef}
        data={loading || error ? [] : results}
        keyExtractor={(item, index) =>
          `${item.source}-${item.id || index}-${index}`
        }
        renderItem={renderItem}
        ListHeaderComponent={renderSearchHeader()}
        ListEmptyComponent={renderEmptyOrStatus()}
        ListFooterComponent={renderFooter()}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
      />

      <Modal
        visible={showSourceModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSourceModal(false)}
      >
        <Pressable
          style={[
            styles.modalBackdrop,
            { backgroundColor: colors.dialogBackdrop },
          ]}
          onPress={() => setShowSourceModal(false)}
        >
          <View
            style={[
              styles.modalCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Select Scripture Source
              </Text>
              <Pressable onPress={() => setShowSourceModal(false)}>
                <IconClose size={18} color={colors.textSecondary} />
              </Pressable>
            </View>
            {GRANTH_SOURCES.map(s => {
              const selected = s.code === source;
              const availability = availableSources[s.code];
              const isAvailable = availability
                ? availability.available
                : s.code !== 'A';
              const pageLabel =
                availability?.maxPage > 0 ? availability.maxPage : s.totalPages;
              return (
                <Pressable
                  key={s.code}
                  disabled={!isAvailable}
                  onPress={() => {
                    if (!isAvailable) {
                      return;
                    }
                    setSource(s.code);
                    setSkip(0);
                    setShowSourceModal(false);
                  }}
                  style={[
                    styles.sourceOption,
                    {
                      backgroundColor: selected
                        ? colors.selectedBg
                        : 'transparent',
                      borderColor: colors.borderSubtle,
                      opacity: isAvailable ? 1 : 0.48,
                    },
                  ]}
                >
                  <View style={styles.sourceOptionText}>
                    <Text style={[styles.sourceName, { color: colors.text }]}>
                      {s.name}
                    </Text>
                    <Text style={[styles.sourceDesc, { color: colors.muted }]}>
                      {isAvailable
                        ? `${pageLabel} Angs • ${
                            availability?.count
                              ? `${availability.count.toLocaleString()} lines offline`
                              : 'Offline ready'
                          }`
                        : 'Not included in offline database'}
                    </Text>
                  </View>
                  {selected && <IconCheck size={18} color={colors.primary} />}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  listContent: {
    padding: SPACING.base,
    paddingBottom: 110,
  },
  headerWrapper: {
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  pageTitleBlock: {
    gap: 4,
  },
  pageTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 24,
  },
  pageSubtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    lineHeight: 19,
  },
  searchCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    minHeight: 48,
    gap: SPACING.sm,
  },
  searchIconAdornment: {
    paddingVertical: 4,
  },
  mainInput: {
    flex: 1,
    fontFamily: FONTS.gurbaniRegular,
    fontSize: 17,
    paddingVertical: 8,
  },
  iconActionBtn: {
    width: 34,
    height: 34,
    borderRadius: RADII.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionBlock: {
    gap: 6,
  },
  filterHeading: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 11,
    letterSpacing: 0.6,
  },
  modeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  modePill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.full,
    borderWidth: 1,
  },
  modePillText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  filtersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
  },
  filterGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  filterLabel: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
  },
  pickerBtn: {
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    maxWidth: 190,
  },
  pickerText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
  },
  angFilterInput: {
    borderWidth: 1,
    borderRadius: RADII.sm,
    width: 68,
    paddingHorizontal: 8,
    paddingVertical: 5,
    fontFamily: FONTS.uiRegular,
    fontSize: 13,
    textAlign: 'center',
  },
  resetBtn: {
    marginLeft: 'auto',
    paddingVertical: 4,
  },
  resetText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  countHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  countText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 12,
  },
  readyCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  readyIconCircle: {
    width: 54,
    height: 54,
    borderRadius: RADII.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  raagBrowser: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.base,
    gap: SPACING.md,
  },
  raagOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  raagOption: {
    borderWidth: 1,
    borderRadius: RADII.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  raagOptionText: { fontFamily: FONTS.uiMedium, fontSize: 12 },
  raagRetry: { paddingVertical: SPACING.sm },
  raagRetryText: { fontFamily: FONTS.uiMedium, fontSize: 12 },
  readyTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
    textAlign: 'center',
  },
  readyText: {
    fontFamily: FONTS.gurbaniRegular,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
  },
  resultCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: SPACING.base,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  resultTextCol: {
    flex: 1,
    gap: 4,
  },
  resultVerse: {
    fontFamily: FONTS.gurbaniRegular,
    fontSize: 18,
    lineHeight: 30,
  },
  resultTranslit: {
    fontFamily: FONTS.editorialItalic,
    fontSize: 13,
    lineHeight: 19,
  },
  resultMetaCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  angBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADII.sm,
  },
  angBadgeText: {
    fontFamily: FONTS.gurbaniMedium,
    fontSize: 12,
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.base,
  },
  pageBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  pageBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
  pageSummaryText: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.base,
    gap: SPACING.sm,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  modalTitle: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 18,
  },
  sourceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  sourceOptionText: {
    flex: 1,
    gap: 2,
  },
  sourceName: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
  sourceDesc: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },
});

export default SearchScreen;
