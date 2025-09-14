import { useEffect, useState } from 'react'
import { Highlight } from '@monorepo/shared/types'

function useFetchHighlights() {
  const [highlights, setHighlights] = useState<Highlight[]>([])
  useEffect(() => {
    const fetchHighlights = async () => {
      const response = await fetch(`http://localhost:4000/api/highlights`)
      const data = await response.json()
      setHighlights(data.data)
    }
    fetchHighlights()
  }, [])
  return highlights
}

export { useFetchHighlights }
