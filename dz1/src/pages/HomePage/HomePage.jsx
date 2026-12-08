import { Link } from 'react-router-dom'
import styles from './HomePage.module.css'

const HomePage = () => {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Rick & Morty Explorer</h1>
      <p className={styles.subtitle}>
        Приложение на React Router v6 с loader'ами и данными из публичного API
      </p>

      <div className={styles.links}>
        <Link to="/episodes" className={styles.linkCard}>
          <span className={styles.icon}>📺</span>
          <h2>Эпизоды</h2>
          <p>Список всех эпизодов сериала</p>
        </Link>

        <Link to="/locations" className={styles.linkCard}>
          <span className={styles.icon}>🌌</span>
          <h2>Локации</h2>
          <p>Планеты и измерения мультивселенной</p>
        </Link>
      </div>
    </section>
  )
}

export default HomePage