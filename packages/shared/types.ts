export type Highlight = {
  id: string
  title: string
  game: string
  tags: string[]
  thumbnail: string
  videoUrl: string
  createdAt: string
  likes: number
}

export type Meta = {
  total: number
  page: number
  limit: number
  totalPages: number
}
