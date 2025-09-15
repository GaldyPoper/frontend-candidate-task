import { useEffect, useState } from 'react'

function useFetchGames() {
  const [games, setGames] = useState<string[]>([])

  const url = 'http://localhost:4000/api/games'

  useEffect(() => {
    const fetchGames = async () => {
      const response = await fetch(url)
      const data = await response.json()
      setGames(data)
    }
    fetchGames()
  }, [url])

  return { games }
}

export { useFetchGames }
