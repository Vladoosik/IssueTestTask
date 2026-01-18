import { FC, useMemo } from 'react';
import {
  StyleProp,
  Text as BaseText,
  type TextProps,
  TextStyle,
} from 'react-native';

import { FontFamily, typographyStyles } from '@/constants';
import { TypographyVariants } from '@/types';

export interface TypographyProps extends TextProps {
  variant: TypographyVariants;
  fontSize?: number;
  color?: string;
  center?: boolean;
  link?: boolean;
  weight?: '300' | '400' | '500' | '600' | '700' | '800' | '900';
}

const getFontFamilyByWeight = (
  variant: TypographyProps['variant'],
  weight: TypographyProps['weight'],
) => {
  switch (weight) {
    case '300':
      return FontFamily.OutfitLight;
    case '400':
      return FontFamily.OutfitRegular;
    case '500':
      return FontFamily.OutfitMedium;
    case '600':
      return FontFamily.OutfitSemiBold;
    case '700':
      return FontFamily.OutfitBold;
    case '800':
      return FontFamily.OutfitExtraBold;
    case '900':
      return FontFamily.OutfitBlack;
    default:
      return typographyStyles[variant].fontFamily;
  }
};

export const Typography: FC<TypographyProps> = ({
  variant = 'bodyRegular',
  color,
  style,
  center,
  fontSize,
  link,
  weight,
  ...rest
}) => {
  const styles: StyleProp<TextStyle> = useMemo(() => {
    const fontFamily = getFontFamilyByWeight(variant, weight);
    const baseStyle = typographyStyles[variant];
    const baseTextAlign = 'textAlign' in baseStyle ? baseStyle.textAlign : undefined;

    return [
      baseStyle,
      {
        color,
        fontSize: fontSize ?? baseStyle.fontSize,
        textAlign: center ? 'center' : baseTextAlign || 'auto',
        textDecorationLine: link ? 'underline' : 'none',
        fontFamily: link && !weight ? FontFamily.OutfitSemiBold : fontFamily,
      },
      style,
    ];
  }, [variant, color, fontSize, center, link, weight, style]);

  return <BaseText style={styles} {...rest} />;
};

