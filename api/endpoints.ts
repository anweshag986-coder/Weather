const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string;
const BASE_URL = import.meta.env.VITE_WEATHER_BASE_URL as string;

export const endpoints = {
  weatherByCity: (city: string): string =>
    `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
};
