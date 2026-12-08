import { useLoaderData, useNavigate } from 'react-router-dom'
import styles from './LocationDetailPage.module.css'

const LocationDetailPage = () => {
  const { location } = useLoaderData()
  const navigate = useNavigate()

  return (
    <article className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className={styles.card}>
        <h1 className={styles.title}>{location.name}</h1>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Тип</span>
            <span className={styles.metaValue}>{location.type}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Измерение</span>
            <span className={styles.metaValue}>{location.dimension}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Резидентов</span>
            <span className={styles.metaValue}>{location.residents.length}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default LocationDetailPage