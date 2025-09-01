import { useContext } from 'react'
import { FiltersContext } from '../../context/FiltersContext'

export default function HighlightsPage() {
  const { filters, setFilters } = useContext(FiltersContext)

  return (
    <div className="">
      <h1>Highlights</h1>
      
      {/* TODO: Add search input */}
      
      {/* TODO: Add game filter dropdown */}
      
      {/* TODO: Add tag filter */}
      
      {/* TODO: Fetch and display highlights in responsive grid */}
      
      {/* TODO: Add pagination */}
    </div>
  )
}
