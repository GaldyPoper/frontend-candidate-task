import React, { createContext } from 'react'

interface Filters {
  game?: string
  search?: string
  tag?: string
}

export const FiltersContext = createContext<{
  filters: Filters
  setFilters: (f: Filters) => void
}>({ filters: {}, setFilters: () => {} })

export function FiltersProvider({ children }: { children: React.ReactNode }) {
  // TODO: Implement filters state management
  // TODO: Add localStorage persistence for filters
  // TODO: Implement setFilters function
  
  return (
    <FiltersContext.Provider value={{ filters: {}, setFilters: () => {} }}>
      {children}
    </FiltersContext.Provider>
  )
}
