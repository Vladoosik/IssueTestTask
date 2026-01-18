const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;

defaultConfig.resolver.assetRegistryPath = 'react-native/Libraries/Image/AssetRegistry';

const extraNodeModules = {
  '@': path.resolve(__dirname, 'src'),
  '@icons': path.resolve(__dirname, 'assets/icons'),
  '@images': path.resolve(__dirname, 'assets/images'),
  '@animations': path.resolve(__dirname, 'assets/animations'),
};

const config = {
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer/react-native'),
  },
  resolver: {
    assetExts: assetExts.filter(ext => ext !== 'svg'),
    sourceExts: [...sourceExts, 'svg', 'json'],
    assetRegistryPath: defaultConfig.resolver.assetRegistryPath,
    extraNodeModules,
  },
};

module.exports = mergeConfig(defaultConfig, config);
