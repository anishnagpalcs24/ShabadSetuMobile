import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  FONTS,
  RADII,
  SPACING,
  TRANSLITERATION_FONT_OPTIONS,
} from '../theme/tokens';

export const TransliterationFontSizeControl = ({
  label,
  value,
  onChange,
  colors,
}) => (
  <View style={styles.container}>
    <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    <View style={styles.options}>
      {TRANSLITERATION_FONT_OPTIONS.map(option => {
        const selected = value === option.id;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="button"
            accessibilityLabel={`${label} size ${option.label}`}
            accessibilityState={{ selected }}
            onPress={() => onChange(option.id)}
            style={[
              styles.option,
              {
                backgroundColor: selected
                  ? colors.primary
                  : colors.surfaceHover,
                borderColor: selected ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.optionText,
                { color: selected ? colors.onPrimary : colors.text },
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: SPACING.xs,
  },
  label: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
  },
  options: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: RADII.sm,
  },
  optionText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 12,
  },
});

export default TransliterationFontSizeControl;
