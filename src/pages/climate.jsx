// Importa hooks usados para guardar dados e executar a consulta após renderizar.
import { useEffect, useState } from 'react'
// Importa os ícones exibidos nos cards e no botão de atualização.
import { CloudSun, Droplets, MapPin, RotateCw, Thermometer, Wind } from 'lucide-react'
// Importa os estilos exclusivos da página de clima.
import './climate.css'
// Importa o cliente Axios configurado com o endereço da API Open-Meteo.
import weatherFetch from '../axios/config'

// Converte códigos numéricos enviados pela API em descrições legíveis.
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

// Lista os códigos meteorológicos considerados inadequados para atividade esportiva.
const unsuitableWeatherCodes = new Set([61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99])
// Guarda as coordenadas geográficas utilizadas na consulta.
const location = {
  latitude: -5.2715,
  longitude: -38.2725,
}

// Define a recomendação ao atleta com base nas condições atuais.
function getRecommendation(current) {
  // Se o vento estiver muito forte, recomenda cautela.
  if (current.wind_speed_10m >= 30) {
    return 'O vento está forte e pode dificultar o controle da bola. Avalie as condições antes de iniciar a atividade.'
  }

  // Se a temperatura estiver muito alta, alerta sobre hidratação e proteção solar.
  if (current.temperature_2m >= 35) {
    return 'A temperatura está elevada. Reforce a hidratação, use proteção solar e faça pausas durante a atividade.'
  }

  // Se o código indicar chuva ou trovoada, informa risco de precipitação.
  if (unsuitableWeatherCodes.has(current.weather_code)) {
    return 'Há previsão de chuva ou trovoadas. Verifique as condições da quadra antes de praticar.'
  }

  // Caso nenhum risco seja identificado, informa que as condições são favoráveis.
  return 'As condições atuais estão favoráveis para a prática esportiva. Mantenha a hidratação e aproveite a atividade.'
}

// Componente responsável pela página de clima.
export default function ClimatePage() {
  // Guarda os dados meteorológicos recebidos da API.
  const [weather, setWeather] = useState(null)
  // Indica se uma consulta está em andamento.
  const [loading, setLoading] = useState(true)
  // Guarda uma mensagem de erro quando a consulta falha.
  const [error, setError] = useState('')
  // Incrementa para solicitar uma nova consulta ao pressionar atualizar.
  const [refreshKey, setRefreshKey] = useState(0)

  // Executa a consulta após o componente ser montado e sempre que refreshKey mudar.
  useEffect(() => {
    // Impede que o componente altere o estado após sair da página.
    let active = true

    // Busca as informações meteorológicas na API.
    async function loadWeather() {
      // Ativa o estado de carregamento antes da consulta.
      setLoading(true)
      // Remove a mensagem de erro de consultas anteriores.
      setError('')

      try {
        // Solicita o endpoint de previsão com os parâmetros configurados.
        const response = await weatherFetch.get('/v1/forecast', {
          params: {
            // Insere latitude e longitude de São João do Jaguaribe.
            ...location,
            // Solicita apenas os dados meteorológicos exibidos pela página.
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
            // Solicita os horários no fuso horário local.
            timezone: 'America/Fortaleza',
          },
        })

        // Guarda os dados recebidos somente quando o componente ainda está ativo.
        if (active) setWeather(response.data)
      } catch (requestError) {
        // Sai da atualização caso o usuário já tenha trocado de página.
        if (!active) return

        // Tenta obter o motivo do erro informado pela API.
        const apiReason = requestError.response?.data?.reason
        // Exibe o motivo da API ou uma mensagem padrão.
        setError(apiReason || 'Não foi possível carregar as informações do clima. Verifique sua conexão e tente novamente.')
      } finally {
        // Finaliza o carregamento quando o componente ainda está ativo.
        if (active) setLoading(false)
      }
    }

    // Inicia a consulta meteorológica.
    loadWeather()
    // Executa a limpeza ao desmontar o componente.
    return () => {
      active = false
    }
  }, [refreshKey])

  // Obtém os dados atuais com segurança caso weather ainda esteja vazio.
  const current = weather?.current
  // Obtém as unidades usadas pela API para cada medida.
  const units = weather?.current_units

  // Monta a estrutura visual da página.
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
