/** Semantic colour tokens. Components never use raw hex values. */
export interface ThemeColors {
  background: string;
  card: string;
  border: string;
  track: string;
  text: string;
  textMuted: string;
  link: string;
  primary: string;
  onPrimary: string;
  primarySoft: string;
  onPrimarySoft: string;
  sage: string;
  sageSoft: string;
  onSageSoft: string;
  coral: string;
  coralSoft: string;
  onCoralSoft: string;
  amber: string;
  amberSoft: string;
  onAmberSoft: string;
  slate: string;
  slateSoft: string;
  onSlateSoft: string;
  error: string;
  errorSoft: string;
  overlay: string;
  shadow: string;
}

export const lightColors: ThemeColors = {
  background: '#F8FAFC',
  card: '#FFFFFF',
  border: '#E2E8F0',
  track: '#F1F5F9',
  text: '#1F2937',
  textMuted: '#626B7A',
  link: '#1D56BD',
  primary: '#5B8DEF',
  onPrimary: '#071B3F',
  primarySoft: '#EBEFFF',
  onPrimarySoft: '#0A2F6E',
  sage: '#7CBF9E',
  sageSoft: '#E6F4EC',
  onSageSoft: '#0A3B26',
  coral: '#F29B8E',
  coralSoft: '#FDEAE6',
  onCoralSoft: '#6E2A1F',
  amber: '#F2BF4B',
  amberSoft: '#FFEDD2',
  onAmberSoft: '#4A3200',
  slate: '#CBD5E1',
  slateSoft: '#F1F5F9',
  onSlateSoft: '#334155',
  error: '#AD453C',
  errorSoft: '#FBEAE8',
  overlay: 'rgba(15, 23, 42, 0.4)',
  shadow: 'rgba(31, 41, 55, 0.07)',
};

/** Ready for dark mode; enable it in ThemeProvider and app.json. */
export const darkColors: ThemeColors = {
  background: '#0F172A',
  card: '#1B2538',
  border: '#2C3950',
  track: '#2C3950',
  text: '#EEF2F8',
  textMuted: '#A3AFC2',
  link: '#9DBDFA',
  primary: '#6F9BF2',
  onPrimary: '#071B3F',
  primarySoft: '#1E2D52',
  onPrimarySoft: '#CFDDFF',
  sage: '#7CBF9E',
  sageSoft: '#1B3A2E',
  onSageSoft: '#C9EBD9',
  coral: '#F29B8E',
  coralSoft: '#44271F',
  onCoralSoft: '#FBD3CB',
  amber: '#F2BF4B',
  amberSoft: '#43341A',
  onAmberSoft: '#FCE3B4',
  slate: '#64748B',
  slateSoft: '#2C3950',
  onSlateSoft: '#D5DEEA',
  error: '#F0A199',
  errorSoft: '#44231F',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: 'rgba(0, 0, 0, 0.3)',
};
