import { useEffect, useState } from 'react'

function useFetchTags() {
  const [tags, setTags] = useState<string[]>([])

  const url = 'http://localhost:4000/api/tags'

  useEffect(() => {
    const fetchTags = async () => {
      const response = await fetch(url)
      const data = await response.json()
      setTags(data)
    }
    fetchTags()
  }, [url])

  return { tags }
}

export { useFetchTags }
