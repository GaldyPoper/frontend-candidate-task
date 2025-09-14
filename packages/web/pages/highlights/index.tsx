import { useContext } from 'react'
import { FiltersContext } from '../../context/FiltersContext'
import {
  useFetchHighlights,
  useFiltersData,
  useFilteredHighlights,
} from '../../hooks'
import { NoHighlights, HighlightsList, FilterSelect } from '../../components'

import styles from '../../styles/Highlights.module.scss'

export default function HighlightsPage() {
  const { filters, setFilters } = useContext(FiltersContext)
  const highlights = useFetchHighlights()
  const { games, tags } = useFiltersData({ highlights })
  const { filteredHighlights } = useFilteredHighlights({
    highlights,
  })

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <h1>Highlights</h1>
        {/* TODO: Add search input */}
        {/* TODO: Add game filter dropdown */}
        <div className={styles.filters}>
          <FilterSelect
            onChange={(e) => setFilters({ ...filters, game: e.target.value })}
            options={games}
            defaultOption="All Games"
          />
          {/* TODO: Add tag filter */}
          <FilterSelect
            onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
            options={tags}
            defaultOption="All Tags"
          />{' '}
        </div>
      </div>

      {/* TODO: Fetch and display highlights in responsive grid */}
      {filteredHighlights?.length && filteredHighlights.length > 0 ? (
        <HighlightsList highlights={filteredHighlights} />
      ) : (
        <NoHighlights />
      )}

      {/* TODO: Add pagination */}
    </div>
  )
}
