import { useLoaderData, useNavigate } from 'react-router-dom'
import styles from './EpisodeDetailPage.module.css'

const EpisodeDetailPage = () => {
  const { episode } = useLoaderData()
  const navigate = useNavigate()

  return (
    <article className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className={styles.card}>
        <span className={styles.code}>{episode.episode}</span>
        <h1 className={styles.title}>{episode.name}</h1>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Дата выхода</span>
            <span className={styles.metaValue}>{episode.air_date}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Персонажей в эпизоде</span>
            <span className={styles.metaValue}>{episode.characters.length}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>ID эпизода</span>
            <span className={styles.metaValue}>{episode.id}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default EpisodeDetailPage