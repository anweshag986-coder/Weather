import type { WeatherResponse } from "../types";

type Props = {
  data: WeatherResponse;
  unit: "metric" | "imperial";
};

export default function WeatherCard({ data, unit }: Props) {
  const tempC = data.main.temp;
  const temp = unit === "metric" ? tempC : (tempC * 9) / 5 + 32;
  const unitSymbol = unit === "metric" ? "°C" : "°F";
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  return (
    <div className="card">
      <h2>{data.name}</h2>
      <img src={iconUrl} alt={data.weather[0].description} />
      <div className="temp">
        {Math.round(temp)}
        {unitSymbol}
      </div>
      <div className="desc">{data.weather[0].description}</div>
      <div className="meta">Humidity: {data.main.humidity}%</div>
    </div>
  );
}




