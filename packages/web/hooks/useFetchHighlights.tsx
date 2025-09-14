import { useEffect, useState } from 'react'
import { Highlight, Meta } from '@monorepo/shared/types'

type UseFetchHighlightsProps = {
  search?: string
  game?: string
  tag?: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: string
}

function useFetchHighlights({
  page,
  limit,
  search,
  game,
  tag,
  sortBy,
  sortOrder,
}: UseFetchHighlightsProps) {
  const [highlights, setHighlights] = useState<Highlight[]>([])
  const [meta, setMeta] = useState<Meta | null>(null)

  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (game) params.append('game', game)
  if (tag) params.append('tag', tag)
  if (page) params.append('page', String(page))
  if (limit) params.append('limit', String(limit))
  if (sortBy) params.append('sortBy', sortBy)
  if (sortOrder) params.append('sortOrder', sortOrder)
  const url = `http://localhost:4000/api/highlights?${params.toString()}`

  useEffect(() => {
    const fetchHighlights = async () => {
      const response = await fetch(url)
      const data = await response.json()
      setHighlights(data.data)
      setMeta(data.meta)
    }
    fetchHighlights()
  }, [url])

  return { highlights, meta }
}

export { useFetchHighlights }
