import { Platform, type TextStyle } from 'react-native';

export const color = {
  void: '#0B0B0C',
  field: '#141416',
  fieldRaised: '#1C1C1F',
  line: '#2C2C31',
  bone: '#E8E4DC',
  boneDim: '#9A958C',
  ember: '#C45C3E',
  iron: '#7A868E',
  danger: '#C24B4B',
} as const;

export const space = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 40,
  xxl: 64,
} as const;

const serif: TextStyle['fontFamily'] = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  web: 'Georgia, "Iowan Old Style", Palatino, serif',
  default: 'serif',
});

export const type = {
  display: {
    fontFamily: serif,
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: 0.2,
    color: color.bone,
  },
  title: {
    fontFamily: serif,
    fontSize: 24,
    lineHeight: 30,
    color: color.bone,
  },
  body: {
    fontSize: 17,
    lineHeight: 26,
    color: color.bone,
  },
  dim: {
    fontSize: 15,
    lineHeight: 22,
    color: color.boneDim,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.4,
    textTransform: 'uppercase' as const,
    color: color.iron,
  },
  small: {
    fontSize: 13,
    lineHeight: 18,
    color: color.boneDim,
  },
};

export const layout = {
  maxWidth: 560,
};
