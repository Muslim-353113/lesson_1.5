import { Link } from 'react-router-dom'
import styles from './EpisodeCard.module.css'

export const EpisodeCard = ({ episode }) => {
  return (
    <Link to={`/episodes/${episode.id}`} className={styles.card}>
      <span className={styles.code}>{episode.episode}</span>
      <h3 className={styles.title}>{episode.name}</h3>
      <p className={styles.date}>📅 {episode.air_date}</p>
    </Link>
  )
}