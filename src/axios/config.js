// Importa o cliente HTTP usado para realizar consultas.
import axios from "axios";

// Cria uma instância configurada com o endereço principal da API.
const weatherFetch = axios.create({
    // Define o domínio usado antes de cada endpoint chamado pela aplicação.
    baseURL: "https://api.open-meteo.com"
});

// Disponibiliza a instância para uso em outros arquivos.
export default weatherFetch;