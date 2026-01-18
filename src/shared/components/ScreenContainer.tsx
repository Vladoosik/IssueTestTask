import { FC } from 'react';
import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
import { Edges, SafeAreaView } from 'react-native-safe-area-context';
import { scaleH } from '@/utils';

interface Props extends ViewProps {
  edges?: Edges;
  paddingHorizontalEnabled?: boolean;
  paddingBottomEnabled?: boolean;
  containerStyle?: ViewStyle;
}

export const ScreenContainer: FC<Props> = ({
  containerStyle,
  style,
  edges = ['top', 'right', 'left'],
  paddingHorizontalEnabled = true,
  paddingBottomEnabled = true,
  ...restProps
}) => {
  return (
    <SafeAreaView style={[styles.flexContainer, containerStyle]} edges={edges}>
      <View
        style={[
          styles.container,
          style,
          {
            paddingHorizontal: paddingHorizontalEnabled
              ? styles.container.paddingHorizontal
              : 0,
            paddingBottom: paddingBottomEnabled
              ? styles.container.paddingBottom
              : 0,
          },
        ]}
        {...restProps}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    flexGrow: 1,
    paddingHorizontal: scaleH(16),
    paddingBottom: scaleH(34),
  },
});
