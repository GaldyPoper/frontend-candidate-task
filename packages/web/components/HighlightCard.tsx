import Link from 'next/link'
import type { Highlight } from '@monorepo/shared/types'
import Image from 'next/image'
import { GameAndDate, Tags } from '.'

import styles from '../styles/HighlightCard.module.scss'

function HighlightCard({
  highlight,
  priority = false,
}: {
  highlight: Highlight
  priority?: boolean
}) {
  return (
    <Link href={`/highlights/${highlight.id}`} className={styles.card}>
      {/* TODO: Add thumbnail image with lazy loading */}
      <div className={styles.thumbnailContainer}>
        <Image
          src={highlight.thumbnail}
          alt={highlight.title}
          width={400}
          height={300}
          className={styles.thumbnail}
          loading={priority ? 'eager' : 'lazy'}
          priority={priority}
        />
        <div className={styles.thumbnailOverlay}>
          <button>More info</button>
        </div>
      </div>

      <div className={styles.meta}>
        {/* TODO: Display title */}
        <p className={styles.title}>{highlight.title}</p>
        <Tags tags={highlight.tags} />
        <GameAndDate game={highlight.game} date={highlight.createdAt} />
      </div>
    </Link>
  )
}

export { HighlightCard }
