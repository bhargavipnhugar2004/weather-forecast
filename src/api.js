import axios from 'axios';

const API_KEY = '76cc9767b2f39ba71ebff87cd9825f5c';
const BASE_URL = 'http://api.weatherstack.com'; // Use http for standard keys

const weatherApi = axios.create({
    baseURL: BASE_URL,
    params: {
        access_key: API_KEY,
    },
});

export const fetchCurrentWeather = (query) =>
    weatherApi.get('/current', { params: { query } });

export const fetchForecast = (query) =>
    weatherApi.get('/forecast', { params: { query, forecast_days: 7 } });

export const fetchHistorical = (query, date) =>
    weatherApi.get('/historical', { params: { query, historical_date: date } });

export const fetchMarine = (query) =>
    weatherApi.get('/marine', { params: { query } });

export default weatherApi;
