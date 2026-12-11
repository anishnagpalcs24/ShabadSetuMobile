import React, { useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { IconArrowRight,Radio } from './Icons';
import { FONTS, RADII, SPACING } from '../theme/tokens';

export const OFFICIAL_SGPC_LIVE_URL =
  'https://sgpc.net/live-kirtan-sri-harmandir-sahib/';

export const LiveKirtanCard = ({ colors }) => {
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState(null);

  const openOfficialBroadcast = async () => {
    if (opening) return;

    setOpening(true);
    setError(null);

    try {
      await Linking.openURL(OFFICIAL_SGPC_LIVE_URL);
    } catch {
      setError("Unable to open SGPC's live broadcast. Please try again.");
    } finally {
      setOpening(false);
    }
  };

  return (
    <Pressable
      onPress={openOfficialBroadcast}
      disabled={opening}
      accessibilityRole="button"
      accessibilityLabel="Open Sri Harmandir Sahib official live Kirtan"
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: pressed
            ? colors.surfaceActive
            : colors.surface,
          borderColor: pressed ? colors.borderSubtle : colors.border_2,
          opacity: opening ? 0.75 : 1,
        },
      ]}
    >
      {/* Top Row */}
      <View style={styles.topRow}>
        <Image 
          source={require('../assets/images/hero-sanctuary.jpg')}
          style={styles.thumbnail}
          resizeMode="cover"
          accessibilityLabel="Sri Harmandir Sahib"
        />

        <View style={styles.details}>
          <View
            style={[
              styles.badge,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            
          
          <Radio
            size={18}
            color={colors.primary}
          />
       
         
          </View>
            

          <Text style={[styles.title, { color: colors.text }]}>
            Sri Harmandir Sahib
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Gurbani Kirtan · Amritsar
          </Text>
        </View>

        {!opening && (
          <IconArrowRight
            size={18}
            color={colors.primary}
          />
        )}
      </View>

      {/* Description */}
      <Text style={[styles.note, { color: colors.muted }]}>
        Listen on SGPC&apos;s official broadcast. Playback opens on their
        website.
      </Text>

      {/* Error Message */}
      {Boolean(error) && (
        <Text
          accessibilityRole="alert"
          style={[styles.error, { color: colors.error }]}
        >
          {error}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    flexDirection: 'column',
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.base,
    gap: SPACING.md,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
   
    borderColor: '#b4bdba',
  },

  topRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,

   
  },

  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: RADII.md,
   
    borderWidth: 1,
    borderColor: '#D8E2D9',
  },

  details: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },

  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADII.full,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: RADII.full,
    backgroundColor: '#B33A32',
  },

  badgeText: {
    fontFamily: FONTS.uiBold,
    fontSize: 10,
    letterSpacing: 0.5,
  },

  title: {
    fontFamily: FONTS.editorialSemiBold,
    fontSize: 16,
  },

  subtitle: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },

  note: {
    width: '100%',
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
    lineHeight: 18,
  },

  error: {
    fontFamily: FONTS.uiRegular,
    fontSize: 12,
  },
});

export default LiveKirtanCard;