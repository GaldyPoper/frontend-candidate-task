import { useEffect, useState } from 'react'
import { Highlight } from '@monorepo/shared/types'

function useFetchGame(id: string) {
  const [game, setGame] = useState<Highlight | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    const fetchGame = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(
          `http://localhost:4000/api/highlights/${id}`,
          { signal: controller.signal }
        )
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        setGame(data)
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }
    fetchGame()
    return () => {
      controller.abort()
    }
  }, [id])

  return { game, loading, error }
}

export { useFetchGame }
