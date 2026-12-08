import { useLoaderData } from 'react-router-dom'
import { LocationCard } from '../../components'
import styles from './LocationListPage.module.css'

const LocationListPage = () => {
  const { locations } = useLoaderData()

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Локации</h1>
        <p className={styles.subtitle}>
          Всего в API: {locations.length} локаций (показаны первые)
        </p>
      </div>

      <div className={styles.grid}>
        {locations.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>
    </section>
  )
}

export default LocationListPage