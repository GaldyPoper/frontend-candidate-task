import React, { createContext, useState } from 'react'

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
  const [filters, setFilters] = useState<Filters>({})
  // TODO: Add localStorage persistence for filters

  return (
    <FiltersContext.Provider value={{ filters, setFilters }}>
      {children}
    </FiltersContext.Provider>
  )
}
