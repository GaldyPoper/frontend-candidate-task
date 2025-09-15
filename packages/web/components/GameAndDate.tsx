import styles from '../styles/GameAndDate.module.scss'

function GameAndDate({ game, date }: { game: string; date: string }) {
  return (
    <p className={styles.info}>
      <span className={styles.game}>{game}</span> -
      <span className={styles.date}>{new Date(date).toLocaleDateString()}</span>
    </p>
  )
}

export { GameAndDate }
