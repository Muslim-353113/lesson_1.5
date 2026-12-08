import { useLoaderData } from 'react-router-dom'
import { EpisodeCard } from '../../components'
import styles from './EpisodeListPage.module.css'

const EpisodeListPage = () => {
  const { episodes } = useLoaderData()

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Эпизоды</h1>
        <p className={styles.subtitle}>
          Всего в API: {episodes.length} эпизодов (показаны первые)
        </p>
      </div>

      <div className={styles.grid}>
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>
    </section>
  )
}

export default EpisodeListPage