import express from 'express'
import cors from 'cors'
import path from 'path'
import fs from 'fs'
import { Request, Response } from 'express'

const app = express()
app.use(cors())
app.use(express.json())

const dataPath = path.join(__dirname, 'data', 'highlights.json')

function readData() {
  try {
    const raw = fs.readFileSync(dataPath, 'utf-8')
    return JSON.parse(raw)
  } catch (error) {
    console.error('Error reading data:', error)
    return []
  }
}

function writeData(data: any[]) {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error writing data:', error)
  }
}

// TODO: Add input validation middleware
// TODO: Add rate limiting
// TODO: Add proper error handling middleware
// TODO: Add request logging

// GET /api/highlights - List all highlights with filtering and pagination
app.get('/api/highlights', (req: Request, res: Response) => {
  try {
    const {
      search,
      game,
      tag,
      page = '1',
      limit = '20',
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query as any

    let items = readData()

    // TODO: Implement search functionality
    if (search) {
      items = items.filter((h: any) =>
        h.title.toLowerCase().includes((search as string).toLowerCase())
      )
    }

    // TODO: Implement game filtering
    if (game) {
      items = items.filter((h: any) => h.game === game)
    }

    // TODO: Implement tag filtering
    if (tag) {
      items = items.filter((h: any) => h.tags.includes(tag))
    }

    // TODO: Implement sorting
    items.sort((a: any, b: any) => {
      const aVal = a[sortBy] || ''
      const bVal = b[sortBy] || ''
      return sortOrder === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal)
    })

    // TODO: Implement pagination
    const p = Math.max(parseInt(page as string, 10), 1)
    const l = Math.max(parseInt(limit as string, 10), 1)
    const start = (p - 1) * l
    const end = start + l
    const pageItems = items.slice(start, end)

    res.json({
      meta: {
        total: items.length,
        page: p,
        limit: l,
        totalPages: Math.ceil(items.length / l),
      },
      data: pageItems,
    })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

// GET /api/highlights/:id - Get single highlight
app.get('/api/highlights/:id', (req: Request, res: Response) => {
  try {
    const items = readData()
    const item = items.find((h: any) => h.id === req.params.id)

    if (!item) {
      return res.status(404).json({ error: 'Highlight not found' })
    }

    res.json(item)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

// TODO: Add POST /api/highlights - Create new highlight
// TODO: Add PUT /api/highlights/:id - Update highlight
// TODO: Add DELETE /api/highlights/:id - Delete highlight

// GET /api/games - Get list of available games
app.get('/api/games', (req: Request, res: Response) => {
  try {
    const items = readData()
    const games = [...new Set(items.map((h: any) => h.game))].sort()
    res.json(games)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

// GET /api/tags - Get list of available tags
app.get('/api/tags', (req: Request, res: Response) => {
  try {
    const items = readData()
    const tags = [...new Set(items.flatMap((h: any) => h.tags))].sort()
    res.json(tags)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

// TODO: Add GET /api/stats - Get highlight statistics
// TODO: Add GET /api/highlights/featured - Get featured highlights
// TODO: Add POST /api/highlights/:id/like - Like a highlight
// TODO: Add GET /api/highlights/trending - Get trending highlights

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`))

// POST /api/highlights/:id/like - Like a highlight
app.post('/api/highlights/:id/like', (req: Request, res: Response) => {
  try {
    const items = readData()
    const item = items.find((h: any) => h.id === req.params.id)
    if (!item.likes) {
      item.likes = 1
    } else {
      item.likes++
    }
    writeData(items)
    res.json(item)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

// POST /api/highlights/:id/unlike - Unlike a highlight
app.post('/api/highlights/:id/unlike', (req: Request, res: Response) => {
  try {
    const items = readData()
    const item = items.find((h: any) => h.id === req.params.id)
    if (!item.likes || item.likes > 0) {
      item.likes--
    }
    writeData(items)
    res.json(item)
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})
