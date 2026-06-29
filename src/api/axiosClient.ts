import axios from 'axios';
import { TMDB_BASE_URL } from '@/utils/constants';

const apiKey = import.meta.env.VITE_TMDB_API_KEY;

if (!apiKey || apiKey === 'your_tmdb_api_key_here') {
  console.warn(
    'Missing TMDB API key. Add VITE_TMDB_API_KEY to your .env file.'
  );
}

const axiosClient = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: apiKey,
    language: 'en-US',
  },
});

export default axiosClient;
