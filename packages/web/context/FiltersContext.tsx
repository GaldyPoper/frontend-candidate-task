import React, { createContext, useEffect, useState } from 'react'

interface Filters {
  game?: string
  search?: string
  tag?: string
}

export const FiltersContext = createContext<{
  filters: Filters

  handleFiltersChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    filter: string
  ) => void
}>({ filters: {}, handleFiltersChange: () => {} })

export function FiltersProvider({ children }: { children: React.ReactNode }) {
  // TODO: Implement filters state management
  const [filters, setFilters] = useState<Filters>({})
  // TODO: Add localStorage persistence for filters

  useEffect(() => {
    if (typeof window === 'undefined') return
    const storedFilters = localStorage.getItem('filters')
    if (storedFilters) {
      setFilters(JSON.parse(storedFilters))
    }
  }, [])

  const handleFiltersChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    filter: string
  ) => {
    let newFilters
    switch (filter) {
      case 'search':
        newFilters = { ...filters, search: e.target.value }
        break
      case 'game':
        newFilters = { ...filters, game: e.target.value }
        break
      case 'tag':
        newFilters = { ...filters, tag: e.target.value }
        break
      default:
        newFilters = { ...filters }
    }
    setFilters(newFilters)
    localStorage.setItem('filters', JSON.stringify(newFilters))
  }

  return (
    <FiltersContext.Provider value={{ filters, handleFiltersChange }}>
      {children}
    </FiltersContext.Provider>
  )
}
