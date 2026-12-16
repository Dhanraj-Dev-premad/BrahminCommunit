
const typography = {
  fontFamily: {
    light: 'Inter-Light',
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    semiBold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
  },

  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
  },
};

export const lightTheme = {
  colors: {
    primary: '#600D19',
    secondary: '#FAF5EE',
    background: '#FAF5EE',
    isFocused: '#F4DEC0',
    card: '#F5F5F5',
    text: '#121222',
    border: '#DDDDDD',
    error: '#FF0000',

    splashBackground: '#600D19',
    splashText: '#FAF5EE',
    splashGold: '#C99A35',
    splashRing: 'rgba(201, 154, 53, 0.12)',
    splashLogoBackground: '#FAF5EE',
  },

  typography,

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },

  radius: {
    sm: 6,
    md: 12,
    lg: 20,
  },
};

export const darkTheme = {
  colors: {
    primary: '#648DDB',
    secondary: '#0857A0',
    background: '#121222',
    isFocused: '#34344A',
    card: '#242438',
    text: '#FFFFFF',
    border: '#44445A',
    error: '#FF6B6B',

    splashBackground: '#600D19',
    splashText: '#FAF5EE',
    splashGold: '#C99A35',
    splashRing: 'rgba(201, 154, 53, 0.12)',
    splashLogoBackground: '#FAF5EE',
  },

  typography,
  spacing: lightTheme.spacing,
  radius: lightTheme.radius,
};
