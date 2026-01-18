import { FC } from 'react';
import { Pressable, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { Typography } from './Typography';
import { Colors } from '@/constants';
import { scale, scaleH, scaleV } from '@/utils';

type ButtonProps = {
  onPress: () => void;
  title: string;
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

export const Button: FC<ButtonProps> = ({
  onPress,
  title,
  isLoading = false,
  disabled = false,
  style,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || isLoading}
      style={({ pressed }) => [
        styles.button,
        (disabled || isLoading) && styles.buttonDisabled,
        pressed && !disabled && !isLoading && styles.buttonPressed,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={Colors.white} />
      ) : (
        <Typography variant="subtitle1" color={Colors.white}>
          {title}
        </Typography>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.purple60,
    paddingVertical: scaleV(14),
    paddingHorizontal: scaleH(24),
    borderRadius: scale(8),
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: scaleV(48),
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonPressed: {
    opacity: 0.8,
  },
});

