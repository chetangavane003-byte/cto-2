export type Theme = {
  colors: {
    background: string;
    surface: string;
    text: string;
    mutedText: string;
    primary: string;
    border: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
  };
};

export const lightTheme: Theme = {
  colors: {
    background: '#FFFFFF',
    surface: '#F7F7F8',
    text: '#111827',
    mutedText: '#6B7280',
    primary: '#2563EB',
    border: '#E5E7EB',
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 22,
    xl: 28,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
  },
};

export const darkTheme: Theme = {
  colors: {
    background: '#0B1220',
    surface: '#111827',
    text: '#F9FAFB',
    mutedText: '#9CA3AF',
    primary: '#60A5FA',
    border: '#1F2937',
  },
  spacing: lightTheme.spacing,
  radius: lightTheme.radius,
};
