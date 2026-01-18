import { DefaultTheme, Theme } from '@react-navigation/native';
import { Colors, FontFamily } from '@/constants';

export const appTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: 'rgb(255, 45, 85)',
    background: Colors.gray60,
  },
  fonts: {
    regular: {
      fontFamily: FontFamily.OutfitBlack,
      fontWeight: '500',
    },
    medium: {
      fontFamily: FontFamily.OutfitMedium,
      fontWeight: '500',
    },
    bold: {
      fontFamily: FontFamily.OutfitBold,
      fontWeight: '600',
    },
    heavy: {
      fontFamily: FontFamily.OutfitExtraBold,
      fontWeight: '700',
    },
  },
};
