import axios from 'axios'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string

const instance = axios.create({
  baseURL: `https://api.openweathermap.org/data/2.5`,

  params: {
    appid: API_KEY,
  },
})

export default instance