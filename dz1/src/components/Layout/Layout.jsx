import { NavLink, Outlet, useNavigation, Link } from 'react-router-dom'
import styles from './Layout.module.css'

export const Layout = () => {
  const navigation = useNavigation()
  const isLoading = navigation.state === 'loading'

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          👽 Rick & Morty
        </Link>

        <nav className={styles.nav}>
          <NavLink
            to="/episodes"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Эпизоды
          </NavLink>
          <NavLink
            to="/locations"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Локации
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        {isLoading && (
          <div className={styles.progressBar}></div>
        )}
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <p>© 2025 Rick & Morty Explorer. Данные: rickandmortyapi.com</p>
      </footer>
    </div>
  )
}