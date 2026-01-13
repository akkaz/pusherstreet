import { createTheme } from '@mantine/core';

export const theme = createTheme({
  colorScheme: 'dark',
  primaryColor: 'blue',
  
  colors: {
    // Dark backgrounds
    dark: [
      '#C1C2C5',
      '#A6A7AB',
      '#909296',
      '#5c5f66',
      '#373A40',
      '#2C2E33',
      '#25262b',
      '#1A1B1E',
      '#141517',
      '#101113',
    ],
    
    // Electric Blue (primary)
    blue: [
      '#E7F5FF',
      '#D0EBFF',
      '#A5D8FF',
      '#74C0FC',
      '#4DABF7',
      '#339AF0',
      '#228BE6',
      '#1C7ED6',
      '#1971C2',
      '#1864AB',
    ],
    
    // Neon Green (success/wins)
    green: [
      '#EBFBEE',
      '#D3F9D8',
      '#B2F2BB',
      '#8CE99A',
      '#69DB7C',
      '#51CF66',
      '#40C057',
      '#37B24D',
      '#2F9E44',
      '#2B8A3E',
    ],
    
    // Vibrant Purple (accent)
    violet: [
      '#F3F0FF',
      '#E5DBFF',
      '#D0BFFF',
      '#B197FC',
      '#9775FA',
      '#845EF7',
      '#7950F2',
      '#7048E8',
      '#6741D9',
      '#5F3DC4',
    ],
    
    // Hot Pink (danger/delete)
    pink: [
      '#FFF0F6',
      '#FFDEEB',
      '#FCC2D7',
      '#FAA2C1',
      '#F783AC',
      '#F06595',
      '#E64980',
      '#D6336C',
      '#C2255C',
      '#A61E4D',
    ],
    
    // Vibrant Orange (warning)
    orange: [
      '#FFF4E6',
      '#FFE8CC',
      '#FFD8A8',
      '#FFC078',
      '#FFA94D',
      '#FF922B',
      '#FD7E14',
      '#F76707',
      '#E8590C',
      '#D9480F',
    ],
  },
  
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontFamilyMonospace: 'Monaco, Courier, monospace',
  
  headings: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontWeight: 700,
    sizes: {
      h1: { fontSize: '2.5rem', lineHeight: '1.2' },
      h2: { fontSize: '2rem', lineHeight: '1.3' },
      h3: { fontSize: '1.5rem', lineHeight: '1.4' },
    },
  },
  
  spacing: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  
  radius: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
  },
  
  shadows: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.5)',
    md: '0 4px 6px rgba(0, 0, 0, 0.5)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.5)',
    xl: '0 20px 25px rgba(0, 0, 0, 0.5)',
  },
  
  defaultRadius: 'md',
  
  components: {
    Button: {
      defaultProps: {
        radius: 'md',
      },
      styles: {
        root: {
          fontWeight: 600,
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    
    Card: {
      defaultProps: {
        radius: 'lg',
        shadow: 'md',
        withBorder: true,
      },
      styles: {
        root: {
          backgroundColor: '#25262b',
          borderColor: '#373A40',
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: '#339AF0',
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 24px rgba(51, 154, 240, 0.2)',
          },
        },
      },
    },
    
    Table: {
      styles: {
        root: {
          backgroundColor: '#25262b',
          borderRadius: '0.75rem',
          overflow: 'hidden',
        },
        thead: {
          backgroundColor: '#2C2E33',
        },
        th: {
          fontWeight: 700,
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          letterSpacing: '0.05em',
          padding: '1rem',
          color: '#C1C2C5',
        },
        td: {
          padding: '1rem',
          borderBottom: '1px solid #373A40',
        },
        tr: {
          transition: 'background-color 0.2s ease',
          '&:hover': {
            backgroundColor: '#2C2E33',
          },
        },
      },
    },
    
    Modal: {
      defaultProps: {
        radius: 'lg',
        shadow: 'xl',
      },
    },
    
    TextInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    
    NumberInput: {
      defaultProps: {
        radius: 'md',
      },
    },
    
    Select: {
      defaultProps: {
        radius: 'md',
      },
    },
    
    Textarea: {
      defaultProps: {
        radius: 'md',
      },
    },
  },
});
