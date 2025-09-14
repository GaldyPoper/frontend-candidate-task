import { useEffect, useState } from 'react'
import { Highlight } from '@monorepo/shared/types'

type UseFiltersDataProps = {
  highlights?: Highlight[]
}

function useFiltersData({ highlights }: UseFiltersDataProps) {
  const [games, setGames] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])

  useEffect(() => {
    if (!highlights || highlights.length === 0) return
    const gamesList: string[] = []
    const tagsList: string[] = []
    highlights.forEach((highlight: Highlight) => {
      gamesList.push(highlight.game)
      tagsList.push(...highlight.tags)
    })
    setGames(Array.from(new Set(gamesList)))
    setTags(Array.from(new Set(tagsList)))
  }, [highlights])

  return { games, tags }
}

export { useFiltersData }
