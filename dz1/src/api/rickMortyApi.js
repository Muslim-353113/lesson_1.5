import axios from 'axios'

const api = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
  timeout: 10000,
})

export const getEpisodes = async () => {
  const { data } = await api.get('/episode')
  return data.results          
}

export const getEpisodeById = async (id) => {
  const { data } = await api.get(`/episode/${id}`)
  return data
}

export const getLocations = async () => {
  const { data } = await api.get('/location')
  return data.results
}

export const getLocationById = async (id) => {
  const { data } = await api.get(`/location/${id}`)
  return data
}