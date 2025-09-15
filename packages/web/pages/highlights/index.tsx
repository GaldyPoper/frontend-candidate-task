import { useContext, useState } from 'react'
import { FiltersContext } from '../../context/FiltersContext'
import { useFetchGames, useFetchHighlights, useFetchTags } from '../../hooks'
import {
  NoHighlights,
  HighlightsList,
  FilterSelect,
  Pagination,
} from '../../components'

import styles from '../../styles/Highlights.module.scss'

const pageSize = 5

const sortOptions = [
  { label: 'Title (A-Z)', sortBy: 'title', sortOrder: 'asc' },
  { label: 'Title (Z-A)', sortBy: 'title', sortOrder: 'desc' },
  { label: 'Newest', sortBy: 'createdAt', sortOrder: 'desc' },
  { label: 'Oldest', sortBy: 'createdAt', sortOrder: 'asc' },
  { label: 'Game (A-Z)', sortBy: 'game', sortOrder: 'asc' },
  { label: 'Game (Z-A)', sortBy: 'game', sortOrder: 'desc' },
  { label: 'Id (A-Z)', sortBy: 'id', sortOrder: 'asc' },
  { label: 'Id (Z-A)', sortBy: 'id', sortOrder: 'desc' },
]

export default function HighlightsPage() {
  const { filters, handleFiltersChange } = useContext(FiltersContext)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [sort, setSort] = useState<(typeof sortOptions)[0]>({
    label: '',
    sortBy: '',
    sortOrder: '',
  })
  const { highlights, meta } = useFetchHighlights({
    ...filters,
    page: currentPage,
    limit: pageSize,
    sortBy: sort?.sortBy,
    sortOrder: sort?.sortOrder,
  })
  const { games } = useFetchGames()
  const { tags } = useFetchTags()

  return (
    <div className={styles.page}>
      <h1>Highlights</h1>

      <div className={styles.actions}>
        {/* TODO: Add search input */}
        <input
          onChange={(e) => handleFiltersChange(e, 'search')}
          placeholder="Search by title"
          className={styles.search}
          value={filters?.search || ''}
        />
        {/* TODO: Add game filter dropdown */}

        {games?.length > 0 ? (
          <FilterSelect
            onChange={(e) => handleFiltersChange(e, 'game')}
            options={games}
            defaultOption="All Games"
            value={filters?.game || ''}
          />
        ) : null}
        {/* TODO: Add tag filter */}
        {tags?.length > 0 ? (
          <FilterSelect
            onChange={(e) => handleFiltersChange(e, 'tag')}
            options={tags}
            defaultOption="All Tags"
            value={filters?.tag || ''}
          />
        ) : null}

        <FilterSelect
          onChange={(e) =>
            setSort(
              sortOptions.find((option) => option.label === e.target.value)!
            )
          }
          options={sortOptions.map((option) => option.label)}
          defaultOption="Sort by"
        />
      </div>

      {!highlights?.length || highlights.length === 0 ? (
        <NoHighlights />
      ) : (
        <HighlightsList highlights={highlights} />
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
