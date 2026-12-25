import React from 'react';
import { Image, type ImageStyle, type StyleProp } from 'react-native';

interface LunaraLogoProps {
  /** Width and height of the square logo image in pixels. */
  size?: number;
  style?: StyleProp<ImageStyle>;
}

/**
 * Official Lunara A27 logo. This renders the uploaded artwork directly —
 * do not recreate it with text or shapes.
 */
export default function LunaraLogo({ size = 64, style }: LunaraLogoProps) {
  return (
    <Image
      source={require('../assets/lunara-logo.png')}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
      accessible
      accessibilityRole="image"
      accessibilityLabel="Lunara A27 logo with silver crescent moon, crab and gold border"
      accessibilityIgnoresInvertColors
    />
  );
}
