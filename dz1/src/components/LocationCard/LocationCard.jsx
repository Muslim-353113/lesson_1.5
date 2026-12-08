import { Link } from 'react-router-dom'
import styles from './LocationCard.module.css'

export const LocationCard = ({ location }) => {
  return (
    <Link to={`/locations/${location.id}`} className={styles.card}>
      <h3 className={styles.title}>{location.name}</h3>
      <p className={styles.field}>
        <span className={styles.label}>Тип:</span> {location.type}
      </p>
      <p className={styles.field}>
        <span className={styles.label}>Измерение:</span> {location.dimension}
      </p>
    </Link>
  )
}