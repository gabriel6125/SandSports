import axios from "axios";

const weatherFetch = axios.create({
    baseURL: "https://api.open-meteo.com"
});

export default weatherFetch;