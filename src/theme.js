import { Platform } from 'react-native';

// Teemamäärittely, jota olisi pitänyt käyttää enemmän
const theme = {
  colors: {
    textPrimary: '#24292e',
    textSecondary: '#586069',
    textTertiary: '#ffffff',
    primary: '#0366d6',
    error: '#d73a4a',
  },
  fontSizes: {
    body: 14,
    subheading: 16,
    heading: 20,
  },
  fonts: {
    main: Platform.select({
      ios: 'Arial',
      android: 'Roboto',
      default: 'Sans-Serif',
    }),
  },
  fontWeights: {
    normal: '400',
    bold: '700',
  },
};

export default theme;