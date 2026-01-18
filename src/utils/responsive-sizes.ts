import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const designScreenSize = { width: 402, height: 874 };

const verticalScale = Math.min(
  Math.max(height / designScreenSize.height, 0.7),
  1,
);
const horizontalScale = Math.min(
  Math.max(width / designScreenSize.width, 0.7),
  1,
);
const averageScale = (verticalScale + horizontalScale) / 2;

const getResponsiveVerticalSize = (size: number) => {
  return Math.round(verticalScale * size);
};

const getResponsiveHorizontalSize = (size: number) => {
  return Math.round(horizontalScale * size);
};

const getResponsiveSize = (size: number) => {
  return Math.round(averageScale * size);
};

export {
  getResponsiveSize as scale,
  getResponsiveHorizontalSize as scaleH,
  getResponsiveVerticalSize as scaleV,
};
