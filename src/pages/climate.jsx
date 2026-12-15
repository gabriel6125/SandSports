import { useEffect, useState } from 'react'
import axios from 'axios'
import { CloudSun, Droplets, MapPin, RotateCw, Thermometer, Wind } from 'lucide-react'
import './climate.css'

const weatherDescriptions = {
  0: 'Céu limpo',
  1: 'Predominantemente limpo',
  2: 'Parcialmente nublado',
  3: 'Nublado',
  45: 'Neblina',
  48: 'Neblina com geada',
  51: 'Garoa leve',
  53: 'Garoa moderada',
  55: 'Garoa intensa',
  56: 'Garoa congelante leve',
  57: 'Garoa congelante intensa',
  61: 'Chuva leve',
  63: 'Chuva moderada',
  65: 'Chuva intensa',
  66: 'Chuva congelante leve',
  67: 'Chuva congelante intensa',
  71: 'Neve leve',
  73: 'Neve moderada',
  75: 'Neve intensa',
  77: 'Grãos de neve',
  80: 'Pancadas de chuva leves',
  81: 'Pancadas de chuva moderadas',
  82: 'Pancadas de chuva intensas',
  85: 'Pancadas de neve leves',
  86: 'Pancadas de neve intensas',
  95: 'Trovoada',
  96: 'Trovoada com granizo leve',
  99: 'Trovoada com granizo intenso',
}

const unsuitableWeatherCodes = new Set([61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99])
const weatherUrl = 'https://api.open-meteo.com/v1/forecast'
const location = {
  latitude: -5.2715,
  longitude: -38.2725,
}

function getRecommendation(current) {
  if (current.wind_speed_10m >= 30) {
    return 'O vento está forte e pode dificultar o controle da bola. Avalie as condições antes de iniciar a atividade.'
  }

  if (current.temperature_2m >= 35) {
    return 'A temperatura está elevada. Reforce a hidratação, use proteção solar e faça pausas durante a atividade.'
  }

  if (unsuitableWeatherCodes.has(current.weather_code)) {
    return 'Há previsão de chuva ou trovoadas. Verifique as condições da quadra antes de praticar.'
  }

  return 'As condições atuais estão favoráveis para a prática esportiva. Mantenha a hidratação e aproveite a atividade.'
}

export default function ClimatePage() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadWeather() {
      setLoading(true)
      setError('')

      try {
        const response = await axios.get(weatherUrl, {
          params: {
            ...location,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
            timezone: 'America/Fortaleza',
          },
        })

        if (active) setWeather(response.data)
      } catch (requestError) {
        if (!active) return

        const apiReason = requestError.response?.data?.reason
        setError(apiReason || 'Não foi possível carregar as informações do clima. Verifique sua conexão e tente novamente.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadWeather()
    return () => {
      active = false
    }
  }, [refreshKey])

  const current = weather?.current
  const units = weather?.current_units

  return (
    <section className="climate-page">
      <div className="climate-page__inner">
        <header className="climate-page__heading">
          <span>Condições para praticar</span>
          <h1>Clima na areia</h1>
          <p>Consulte as condições meteorológicas atuais antes de entrar em quadra.</p>
        </header>

        <div className="climate-location">
          <MapPin aria-hidden="true" />
          <span>São João do Jaguaribe, Ceará</span>
          <span className="climate-location__source">Dados atuais via Open-Meteo</span>
        </div>

        {loading && (
          <p className="climate-state" role="status" aria-live="polite">
            Carregando as condições meteorológicas...
          </p>
        )}

        {!loading && error && (
          <div className="climate-error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => setRefreshKey((key) => key + 1)}>
              <RotateCw aria-hidden="true" />
              Tentar novamente
            </button>
          </div>
        )}

        {!loading && !error && current && (
          <>
            <div className="climate-cards">
              <article className="climate-card climate-card--condition">
                <CloudSun aria-hidden="true" />
                <span>Condição atual</span>
                <strong>{weatherDescriptions[current.weather_code] || 'Condição não informada'}</strong>
              </article>
              <article className="climate-card">
                <Thermometer aria-hidden="true" />
                <span>Temperatura</span>
                <strong>
                  {current.temperature_2m}
                  {units.temperature_2m}
                </strong>
                <small>Sensação de {current.apparent_temperature}{units.apparent_temperature}</small>
              </article>
              <article className="climate-card">
                <Wind aria-hidden="true" />
                <span>Velocidade do vento</span>
                <strong>
                  {current.wind_speed_10m} {units.wind_speed_10m}
                </strong>
              </article>
              <article className="climate-card">
                <Droplets aria-hidden="true" />
                <span>Umidade relativa</span>
                <strong>
                  {current.relative_humidity_2m}
                  {units.relative_humidity_2m}
                </strong>
              </article>
            </div>

            <aside className="climate-recommendation">
              <h2>Recomendação ao atleta</h2>
              <p>{getRecommendation(current)}</p>
              <small>
                Atualizado em {new Date(current.time).toLocaleString('pt-BR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                  timeZone: 'America/Fortaleza',
                })}
              </small>
            </aside>
          </>
        )}
      </div>
    </section>
  )
}
