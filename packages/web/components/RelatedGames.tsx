import { useFetchHighlights } from '../hooks'
import { HighlightsList } from '.'

import styles from '../styles/RelatedGames.module.scss'

type RelatedGamesProps = {
  game: string
  id: string
}

function RelatedGames({ game, id }: RelatedGamesProps) {
  const { highlights } = useFetchHighlights({ game })

  const relatedGames = highlights.filter((highlight) => highlight.id !== id)

  if (relatedGames.length === 0) return null

  return (
    <div className={styles.container}>
      <h2>Related Games</h2>
      <HighlightsList highlights={relatedGames} />
    </div>
  )
}

export { RelatedGames }
