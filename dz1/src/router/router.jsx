import { createBrowserRouter } from 'react-router-dom'
import { Layout, ErrorPage } from '../components'
import {
  HomePage,
  EpisodeListPage,
  EpisodeDetailPage,
  LocationListPage,
  LocationDetailPage,
} from '../pages'
import {
  getEpisodes,
  getEpisodeById,
  getLocations,
  getLocationById,
} from '../api/rickMortyApi'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },

      {
        path: 'episodes',
        loader: async () => {
          const episodes = await getEpisodes()
          return { episodes }
        },
        element: <EpisodeListPage />,
      },
      {
        path: 'episodes/:id',
        loader: async ({ params }) => {
          const episode = await getEpisodeById(params.id)
          return { episode }
        },
        element: <EpisodeDetailPage />,
      },
      {
        path: 'locations',
        loader: async () => {
          const locations = await getLocations()
          return { locations }
        },
        element: <LocationListPage />,
      },
      {
        path: 'locations/:id',
        loader: async ({ params }) => {
          const location = await getLocationById(params.id)
          return { location }
        },
        element: <LocationDetailPage />,
      },
    ],
  },
])