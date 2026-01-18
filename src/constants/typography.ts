import { StyleSheet } from 'react-native';
import { FontFamily } from './fonts';

export const typographyStyles = StyleSheet.create({
  display1: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 48,
    lineHeight: 48,
    letterSpacing: 0,
  },
  h1: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 32,
    lineHeight: 32,
    letterSpacing: 0,
  },
  h2: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 24,
    lineHeight: 24, // 100% of 24px
    letterSpacing: 0,
  },
  subtitle1: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 20,
    lineHeight: 20, // 100% of 20px
    letterSpacing: 0,
    textAlign: 'center',
  },
  subtitle2: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 16,
    lineHeight: 16, // 100% of 16px
    letterSpacing: 0,
  },
  bodyRegular: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 14,
    lineHeight: 19.6, // 140% of 14px
    letterSpacing: 0,
  },
  bodyBody2: {
    fontFamily: FontFamily.OutfitRegular,
    fontSize: 13,
    lineHeight: 18.2, // 140% of 13px
    letterSpacing: 0,
  },
  bodyLight: {
    fontFamily: FontFamily.OutfitLight,
    fontSize: 14,
    lineHeight: 19.6, // 140% of 14px
    letterSpacing: 0,
  },
  bodyTab: {
    fontFamily: FontFamily.OutfitLight,
    fontSize: 13,
    lineHeight: 13,
    letterSpacing: 0,
  },
});
