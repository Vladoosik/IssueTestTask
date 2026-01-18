import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { Colors, typographyStyles } from '@/constants';
import { Typography } from './Typography';
import SearchIcon from '@icons/search.svg';

export interface SearchInputProps extends TextInputProps {
  error?: string;
  containerStyle?: ViewStyle;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  error,
  containerStyle,
  style,
  onFocus,
  onBlur,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus: TextInputProps['onFocus'] = (e) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur: TextInputProps['onBlur'] = (e) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const borderColor = error
    ? Colors.error
    : isFocused
      ? Colors.purple60
      : Colors.borderGray;

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.inputContainer, { borderColor }]}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={Colors.dark80}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...textInputProps}
        />
        <View style={styles.iconContainer}>
          <SearchIcon width={20} height={20} color={Colors.dark80} />
        </View>
      </View>
      {error && (
        <Typography variant="bodyLight" style={styles.errorText}>
          {error}
        </Typography>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    ...typographyStyles.bodyLight,
    padding: 0,
    margin: 0,
  },
  iconContainer: {
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    marginTop: 8,
    color: Colors.error,
  },
});

