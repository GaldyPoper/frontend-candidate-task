import { useContext, useState } from 'react'
import { FiltersContext } from '../../context/FiltersContext'
import { useFetchHighlights, useFiltersData } from '../../hooks'
import {
  NoHighlights,
  HighlightsList,
  FilterSelect,
  Pagination,
} from '../../components'

import styles from '../../styles/Highlights.module.scss'

const pageSize = 5

export default function HighlightsPage() {
  const { filters, setFilters } = useContext(FiltersContext)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const { highlights, meta } = useFetchHighlights({
    ...filters,
    page: currentPage,
    limit: pageSize,
  })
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
      {meta ? (
        <Pagination
          meta={meta}
          onPageChange={setCurrentPage}
          currentPage={currentPage}
        />
      ) : null}
    </div>
  )
}
