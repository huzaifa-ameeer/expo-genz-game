import { Text as RNText, type TextProps } from 'react-native';

export const Fonts = {
  regular: 'SpaceGrotesk_400Regular',
  medium: 'SpaceGrotesk_500Medium',
  semibold: 'SpaceGrotesk_600SemiBold',
  bold: 'SpaceGrotesk_700Bold',
  display: 'Anton_400Regular',
} as const;

export function AppText({ style, ...props }: TextProps) {
  return <RNText {...props} style={[{ fontFamily: Fonts.regular }, style]} />;
}
