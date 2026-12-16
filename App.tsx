import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from './App.styles';
import {
  describeWeather,
  fetchWeather,
  WeatherReport,
} from './weather';

type TemperatureUnit = 'C' | 'F';

function convertTemperature(value: number, unit: TemperatureUnit): number {
  return Math.round(unit === 'C' ? value : (value * 9) / 5 + 32);
}

function formatDay(date: string): string {
  return new Intl.DateTimeFormat('en', { weekday: 'long' }).format(
    new Date(`${date}T12:00:00Z`),
  );
}

export default function App() {
  const [query, setQuery] = useState('Oulu');
  const [weather, setWeather] = useState<WeatherReport | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('C');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const activeRequest = useRef<AbortController | null>(null);

  async function searchWeather(city: string) {
    const search = city.trim();
    if (!search) {
      setError('Enter a city name.');
      return;
    }

    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setLoading(true);
    setError(null);
    try {
      const report = await fetchWeather(search, controller.signal);
      if (!controller.signal.aborted) {
        setWeather(report);
        setQuery(report.location.name);
      }
    } catch (reason) {
      if (!controller.signal.aborted) {
        setError(
          reason instanceof Error
            ? reason.message
            : 'Could not load weather. Please try again.',
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    void searchWeather('Oulu');
    return () => activeRequest.current?.abort();
  }, []);

  const current = weather?.current;
  const daily = weather?.daily;
  const condition = current ? describeWeather(current.weather_code) : null;
  const high = daily?.temperature_2m_max[0] ?? 0;
  const low = daily?.temperature_2m_min[0] ?? 0;

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.appName}>Weather</Text>
          <View style={styles.units} accessibilityLabel="Temperature units">
            {(['C', 'F'] as const).map((option) => (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: unit === option }}
                key={option}
                onPress={() => setUnit(option)}
                style={styles.unitButton}
              >
                <Text
                  style={[
                    styles.unitText,
                    unit === option && styles.selectedUnitText,
                  ]}
                >
                  °{option}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            accessibilityLabel="Search city"
            autoCapitalize="words"
            onChangeText={setQuery}
            onSubmitEditing={() => {
              Keyboard.dismiss();
              void searchWeather(query);
            }}
            placeholder="Search city"
            placeholderTextColor="#858982"
            returnKeyType="search"
            style={styles.searchInput}
            value={query}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              Keyboard.dismiss();
              void searchWeather(query);
            }}
            style={styles.searchButton}
          >
            <Text style={styles.searchButtonText}>Go</Text>
          </Pressable>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {loading && !weather ? (
          <View style={styles.loading}>
            <ActivityIndicator color="#315E52" />
            <Text style={styles.loadingText}>Loading weather…</Text>
          </View>
        ) : weather && current && condition && daily ? (
          <>
            <View style={styles.current}>
              <Text style={styles.location}>
                {weather.location.name}
                {weather.location.country ? `, ${weather.location.country}` : ''}
              </Text>
            </View>

            <View style={styles.temperatureRow}>
              <Text style={styles.temperature}>
                {convertTemperature(current.temperature_2m, unit)}°
              </Text>
              <View style={styles.condition}>
                <Text style={styles.weatherIcon}>{condition.icon}</Text>
                <Text style={styles.conditionText}>{condition.label}</Text>
              </View>
            </View>
            <Text style={styles.highLow}>
              H: {convertTemperature(high, unit)}°  ·  L:{' '}
              {convertTemperature(low, unit)}°  ·  Feels like{' '}
              {convertTemperature(current.apparent_temperature, unit)}°
            </Text>

            <View style={styles.rule} />
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>5-day forecast</Text>
              {daily.time.slice(1, 6).map((day, offset) => {
                const index = offset + 1;
                const forecastCondition = describeWeather(
                  daily.weather_code[index],
                );
                return (
                  <View key={day} style={styles.forecastRow}>
                    <Text style={styles.forecastDay}>{formatDay(day)}</Text>
                    <Text style={styles.forecastIcon}>
                      {forecastCondition.icon}
                    </Text>
                    <Text style={styles.forecastRain}>
                      {daily.precipitation_probability_max[index] ?? 0}%
                    </Text>
                    <Text style={styles.forecastTemp}>
                      {convertTemperature(daily.temperature_2m_max[index], unit)}°
                      <Text style={styles.forecastLow}>
                        {' '}
                        {convertTemperature(daily.temperature_2m_min[index], unit)}°
                      </Text>
                    </Text>
                  </View>
                );
              })}
            </View>

            <Text style={styles.attribution}>
              Weather data: Open-Meteo
            </Text>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}
