export const DESIGN_SYSTEM = {
  colors: {
    primary: '#6C3BFF',
    secondary: '#00D4FF',
    gradient: ['#6C3BFF', '#00D4FF'] as const,
    light: {
      background: '#F8F9FF',
      card: '#FFFFFF',
      textPrimary: '#111827',
      textSecondary: '#6B7280',
      border: '#E5E7EB',
    },
    dark: {
      background: '#0F172A',
      card: '#1E293B',
      textPrimary: '#F8FAFC',
      textSecondary: '#94A3B8',
      border: '#334155',
    },
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  radius: {
    button: 18,
    card: 24,
    input: 16,
    sheet: 32,
    full: 9999,
  },
  typography: {
    fontFamily: {
      primary: 'Poppins',
      secondary: 'Inter',
    },
    sizes: {
      h1: 32,
      h2: 24,
      h3: 20,
      body: 16,
      caption: 14,
    },
  },
  shadows: {
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.06,
      shadowRadius: 24,
      elevation: 5,
    },
    button: {
      shadowColor: '#6C3BFF',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 20,
      elevation: 8,
    },
  },
};
