export interface WeatherLocation {
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface DailyForecast {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
}

export interface WeatherReport {
  location: WeatherLocation;
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
  };
  daily: DailyForecast;
}

interface GeocodingResponse {
  results?: WeatherLocation[];
}

interface ForecastResponse {
  current?: WeatherReport['current'];
  daily?: DailyForecast;
}

export async function fetchWeather(
  city: string,
  signal: AbortSignal,
): Promise<WeatherReport> {
  const search = city.trim();
  if (!search) {
    throw new Error('Enter a city name to see its weather.');
  }

  const geocodingResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}&count=5&language=en&format=json`,
    { signal },
  );
  if (!geocodingResponse.ok) {
    throw new Error('Could not search for that city. Please try again.');
  }

  const geocoding = (await geocodingResponse.json()) as GeocodingResponse;
  const location = geocoding.results?.find(
    (result) => result.name.toLowerCase() === search.toLowerCase(),
  ) ?? geocoding.results?.[0];
  if (!location) {
    throw new Error(`No city found for "${search}". Try another name.`);
  }

  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current: 'temperature_2m,apparent_temperature,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    forecast_days: '7',
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    timezone: 'auto',
  });
  const forecastResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
    { signal },
  );
  if (!forecastResponse.ok) {
    throw new Error('Weather data is unavailable right now. Please try again.');
  }

  const forecast = (await forecastResponse.json()) as ForecastResponse;
  if (!forecast.current || !forecast.daily?.time?.length) {
    throw new Error('The weather service returned incomplete data.');
  }

  return {
    location,
    current: forecast.current,
    daily: forecast.daily,
  };
}

export function describeWeather(code: number): {
  label: string;
  icon: string;
} {
  if (code === 0) return { label: 'Clear sky', icon: '☀️' };
  if (code === 1) return { label: 'Mainly clear', icon: '🌤️' };
  if (code === 2) return { label: 'Partly cloudy', icon: '⛅' };
  if (code === 3) return { label: 'Overcast', icon: '☁️' };
  if ([45, 48].includes(code)) return { label: 'Foggy', icon: '🌫️' };
  if ([51, 53, 55, 56, 57].includes(code)) {
    return { label: 'Drizzle', icon: '🌦️' };
  }
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { label: 'Rainy', icon: '🌧️' };
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: 'Snowy', icon: '❄️' };
  }
  if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: '⛈️' };
  return { label: 'Mixed conditions', icon: '🌥️' };
}
