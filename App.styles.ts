import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F7F3',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 62,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  appName: {
    color: '#202620',
    fontSize: 24,
    fontWeight: '600',
  },
  units: {
    flexDirection: 'row',
    gap: 16,
  },
  unitButton: {
    paddingVertical: 6,
  },
  unitText: {
    color: '#858982',
    fontSize: 15,
  },
  selectedUnitText: {
    color: '#315E52',
    fontWeight: '700',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#D9DBD4',
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    color: '#202620',
    fontSize: 15,
  },
  searchButton: {
    minWidth: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#315E52',
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  errorText: {
    marginTop: 12,
    color: '#A13A32',
    fontSize: 14,
  },
  loading: {
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#666B64',
    fontSize: 14,
  },
  current: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 38,
  },
  location: {
    color: '#202620',
    fontSize: 19,
    fontWeight: '600',
  },
  temperatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginTop: 12,
  },
  temperature: {
    color: '#202620',
    fontSize: 82,
    fontWeight: '300',
    letterSpacing: -5,
  },
  condition: {
    alignItems: 'flex-start',
    gap: 3,
  },
  weatherIcon: {
    fontSize: 28,
  },
  conditionText: {
    color: '#565C55',
    fontSize: 14,
  },
  highLow: {
    marginTop: -4,
    color: '#666B64',
    fontSize: 13,
  },
  rule: {
    height: 1,
    marginTop: 23,
    backgroundColor: '#DDDFD8',
  },
  section: {
    marginTop: 8,
  },
  sectionTitle: {
    marginBottom: 7,
    color: '#202620',
    fontSize: 17,
    fontWeight: '600',
  },
  forecastRow: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DDDFD8',
  },
  forecastDay: {
    flex: 1,
    color: '#343A33',
    fontSize: 14,
  },
  forecastIcon: {
    width: 42,
    fontSize: 18,
    textAlign: 'center',
  },
  forecastRain: {
    width: 42,
    color: '#73786F',
    fontSize: 12,
    textAlign: 'right',
  },
  forecastTemp: {
    width: 78,
    color: '#343A33',
    fontSize: 14,
    textAlign: 'right',
  },
  forecastLow: {
    color: '#858982',
    fontWeight: '400',
  },
  attribution: {
    marginTop: 24,
    color: '#858982',
    fontSize: 11,
    textAlign: 'center',
  },
});
