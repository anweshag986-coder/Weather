import { useState } from 'react'
import axios from './api/axios'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import type { WeatherResponse } from './types'
import toast from "react-hot-toast";
function kelvinToUnit(kelvin: number, unit: 'metric' | 'imperial') {
  if (unit === 'metric') return kelvin - 273.15
  return (kelvin - 273.15) * (9 / 5) + 32
}

export default function App() {
  const [query, setQuery] = useState('')
  const [data, setData] = useState<WeatherResponse | null>(null)
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchWeather = async (city: string) => {
    if (!city) return
    setLoading(true)
    setError(null)
    try {
      const resp = await axios.get('/weather', {
        params: { q: city },
      })
      const raw = resp.data as WeatherResponse
      const converted: WeatherResponse = {
        ...raw,
        main: {
          ...raw.main,
          temp: kelvinToUnit(raw.main.temp, unit),
          temp_min: raw.main.temp_min ? kelvinToUnit(raw.main.temp_min, unit) : undefined,
          temp_max: raw.main.temp_max ? kelvinToUnit(raw.main.temp_max, unit) : undefined,
        },
      }
      setData(converted)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'City not found')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    if (!query.trim()) {
      toast.error("Please select a city first"); 
      return;
    }
    fetchWeather(query.trim());
  };

  return (
    <div className="app">
      <header>
        <h1>Weather</h1>
      </header>

      <main>
        <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />

        <div className="controls">
          <label className="toggle">
            <input
              type="radio"
              name="unit"
              checked={unit === 'metric'}
              onChange={() => setUnit('metric')}
            />
            Celsius
          </label>
          <label className="toggle">
            <input
              type="radio"
              name="unit"
              checked={unit === 'imperial'}
              onChange={() => setUnit('imperial')}
            />
            Fahrenheit
          </label>
        </div>

        {loading && <div className="info">Loading...</div>}
        {error && <div className="error">{error}</div>}
        {data && !loading && <WeatherCard data={data} unit={unit} />}
      </main>

      <footer>
        <small>Data from OpenWeatherMap</small>
      </footer>
    </div>
  )
}
