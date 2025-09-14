import { useContext } from 'react'
import { FiltersContext } from '../../context/FiltersContext'
import { useFetchHighlights, useFiltersData } from '../../hooks'
import { NoHighlights, HighlightsList, FilterSelect } from '../../components'

import styles from '../../styles/Highlights.module.scss'

export default function HighlightsPage() {
  const { filters, setFilters } = useContext(FiltersContext)
  const highlights = useFetchHighlights({ ...filters })
  const { games, tags } = useFiltersData()

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <h1>Highlights</h1>

        <div className={styles.filters}>
          {/* TODO: Add search input */}
          <input
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder="Search"
            className={styles.search}
          />
          {/* TODO: Add game filter dropdown */}
          {games?.length > 0 ? (
            <FilterSelect
              onChange={(e) => setFilters({ ...filters, game: e.target.value })}
              options={games}
              defaultOption="All Games"
            />
          ) : null}
          {/* TODO: Add tag filter */}
          {tags?.length > 0 ? (
            <FilterSelect
              onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
              options={tags}
              defaultOption="All Tags"
            />
          ) : null}
        </div>
      </div>

      {/* TODO: Fetch and display highlights in responsive grid */}
      {highlights?.length && highlights.length > 0 ? (
        <HighlightsList highlights={highlights} />
      ) : (
        <NoHighlights />
      )}

      {/* TODO: Add pagination */}
    </div>
  )
}
