export type Highlight = {
  id: string
  title: string
  game: string
  tags: string[]
  thumbnail: string
  videoUrl: string
  createdAt: string
}

export type Meta = {
  total: number
  page: number
  limit: number
  totalPages: number
}
