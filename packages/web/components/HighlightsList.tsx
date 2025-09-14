import HighlightCard from './HighlightCard'
import { Highlight } from '@monorepo/shared/types'

import styles from '../styles/HighlightsList.module.scss'

type HighlightsListProps = {
  highlights: Highlight[]
}

function HighlightsList({ highlights }: HighlightsListProps) {
  return (
    <div className={styles.grid}>
      {highlights.map((highlight, index) => {
        return (
          <HighlightCard
            key={highlight.id}
            highlight={highlight}
            priority={index < 10}
          />
        )
      })}
    </div>
  )
}

export { HighlightsList }
