// src/constants/theme.js
import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1e3c72',
    accent: '#2a5298',
    background: '#f5f5f5',
    surface: '#ffffff',
    text: '#333333',
    error: '#f44336',
    success: '#4caf50',
    warning: '#ff9800',
  },
};

export const COLORS = {
  primary: '#1e3c72',
  secondary: '#2a5298',
  accent: '#667eea',
  white: '#ffffff',
  black: '#000000',
  gray: '#808080',
  lightGray: '#f5f5f5',
  darkGray: '#333333',
  success: '#4caf50',
  error: '#f44336',
  warning: '#ff9800',
  info: '#2196f3',
};

export const SIZES = {
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};