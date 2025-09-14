import Link from 'next/link'
import type { Highlight } from '@monorepo/shared/types'
import Image from 'next/image'

import styles from '../styles/HighlightCard.module.scss'

export default function HighlightCard({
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

        {/* TODO: Display tags */}
        <p className={styles.tags}>
          {highlight.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </p>
        {/* TODO: Display game and date */}
        <p className={styles.info}>
          <span className={styles.game}>{highlight.game}</span> -{' '}
          <span className={styles.date}>
            {new Date(highlight.createdAt).toLocaleDateString()}
          </span>
        </p>
      </div>
    </Link>
  )
}
