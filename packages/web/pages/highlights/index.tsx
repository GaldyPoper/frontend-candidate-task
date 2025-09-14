import { useContext, useEffect, useState } from 'react'
import { FiltersContext } from '../../context/FiltersContext'
import { Highlight } from '@monorepo/shared/types'
import HighlightCard from '../../components/HighlightCard'
import styles from '../../styles/Highlights.module.scss'

export default function HighlightsPage() {
  const { filters, setFilters } = useContext(FiltersContext)
  const [highlights, setHighlights] = useState<Highlight[]>([])

  useEffect(() => {
    const fetchHighlights = async () => {
      const response = await fetch(`http://localhost:4000/api/highlights`)
      const data = await response.json()
      setHighlights(data.data)
    }
    fetchHighlights()
  }, [])

  console.log('HighlightsPage filters', highlights)

  return (
    <div className={styles.page}>
      <h1>Highlights</h1>

      {/* TODO: Add search input */}

      {/* TODO: Add game filter dropdown */}

      {/* TODO: Add tag filter */}

      {/* TODO: Fetch and display highlights in responsive grid */}
      <div className={styles.grid}>
        {highlights.map((highlight) => (
          <HighlightCard key={highlight.id} highlight={highlight} />
        ))}
      </div>

      {/* TODO: Add pagination */}
    </div>
  )
}
