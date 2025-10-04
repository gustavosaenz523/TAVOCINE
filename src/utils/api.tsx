import axios from 'axios';

const BASE = 'https://api.sampleapis.com/movies';

export type Movie = {
  id?: string | number;
  title: string;
  year?: number | string;
  releaseDate?: string | number;
  posterURL?: string;
  poster?: string;
  plot?: string;
  description?: string;
  genre?: string[] | string;
  director?: string;
  cast?: string[] | string;
  runtime?: number | string;
  rating?: number | string;
};

const api = axios.create({
  baseURL: BASE,
  timeout: 15000
});

export async function fetchByCategory(category: string = 'action-adventure'): Promise<Movie[]> {
  const { data } = await api.get<Movie[]>(`/${category}`);
  return data ?? [];
}


