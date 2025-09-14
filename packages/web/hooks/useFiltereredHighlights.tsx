import { useContext } from 'react'
import { FiltersContext } from '../context/FiltersContext'
import { Highlight } from '@monorepo/shared/types'

type UseFilteredHighlightsProps = {
  highlights?: Highlight[]
}

function useFilteredHighlights({ highlights }: UseFilteredHighlightsProps) {
  const { filters } = useContext(FiltersContext)

  const shouldApplyFilters = filters.game || filters.tag || filters.search

  const filteredHighlights = shouldApplyFilters
    ? highlights?.filter((highlight) => {
        return (
          (filters.game ? highlight.game === filters.game : true) &&
          (filters.tag ? highlight.tags.includes(filters.tag ?? '') : true) &&
          (filters.search
            ? highlight.title
                .toLowerCase()
                .includes(filters.search.toLowerCase())
            : true)
        )
      })
    : highlights

  return { filteredHighlights }
}

export { useFilteredHighlights }
