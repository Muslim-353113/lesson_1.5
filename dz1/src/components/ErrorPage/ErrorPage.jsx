import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom'
import styles from './ErrorPage.module.css'

export const ErrorPage = () => {
  const error = useRouteError()

  let title = 'Что-то пошло не так'
  let message = 'Попробуйте обновить страницу или вернуться на главную.'

  if (isRouteErrorResponse(error)) {
    title = `Ошибка ${error.status}`
    message = error.statusText || error.data || 'Страница не найдена'
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.message}>{message}</p>
      <Link to="/" className={styles.btn}>
        ← На главную
      </Link>
    </div>
  )
}