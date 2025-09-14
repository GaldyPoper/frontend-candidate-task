import HighlightCard from './HighlightCard'
import { Highlight } from '@monorepo/shared/types'

import styles from '../styles/HighlightsList.module.scss'

type HighlightsListProps = {
  highlights: Highlight[]
}

function HighlightsList({ highlights }: HighlightsListProps) {
  return (
    <div className={styles.grid}>
      {highlights.map((highlight) => (
        <HighlightCard key={highlight.id} highlight={highlight} />
      ))}
    </div>
  )
}

export { HighlightsList }
