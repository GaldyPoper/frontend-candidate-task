# Task Details - Frontend Development Challenge

This document contains the tasks you need to implement.

---

## 🎯 **Your Tasks**

### 1. Highlights Listing Page (`/highlights`)

**Requirements:**
- 🔄 Fetch highlights from the API (`/api/highlights`)
- 🔄 Render them in a responsive grid
- 🔄 Add filters by game and tags
- 🔄 Add search by title
- 🔄 Implement pagination
- 🔄 Implement sorting
- 🔄 Implement lazy-loading of thumbnails

**API Endpoints:**
- `GET /api/highlights` - List all highlights with filtering
- `GET /api/games` - Get available games for filter dropdown
- `GET /api/tags` - Get available tags for filter dropdown

**Query Parameters:**
- `search` - Search by title
- `game` - Filter by game
- `tag` - Filter by tag
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)
- `sortBy` - Sort field (title, game, createdAt, id)
- `sortOrder` - Sort direction (asc, desc)

### 2. Highlight Detail Page (`/highlights/[id]`)

**Requirements:**
- 🔄 Create dynamic route page for individual highlights
- 🔄 Show video player + metadata (title, tags, game, created date)
- 🔄 Show related highlights (from the same game)
- 🔄 Handle loading & error states gracefully

**API Endpoint:**
- `GET /api/highlights/:id` - Get single highlight by ID

### 3. CMS Simulation

**Requirements:**
- 🔄 Extend the highlight model (e.g., add `featured`, `likes`, or `duration`)
- 🔄 Update both API and frontend to support it
- 🔄 Document how this would integrate with a real headless CMS

**Current Highlight Type:**
```typescript
export type Highlight = {
  id: string
  title: string
  game: string
  tags: string[]
  thumbnail: string
  videoUrl: string
  createdAt: string
}
```

### 4. State Management

**Requirements:**
- 🔄 Use the provided React Context for filters/search
- 🔄 Ensure filters/search persist between navigation

### 5. Styling

**Requirements:**
- 🔄 Use SCSS modules for styling
- 🔄 Create responsive design

### 6. Bonus Features (Optional)

- 🔄 Add a GraphQL endpoint in the API
- 🔄 Use Next.js ISR/SSG for the highlights page
- 🔄 Add Cypress tests for navigation + filters
- 🔄 Dockerize the project
- 🔄 Show performance profiling

---

## 📊 **Demo Data**

The API serves demo highlight data with 20 sample highlights across multiple games:

**Available Games:** Valorant, CS:GO, Apex Legends, Fortnite, League of Legends, Rocket League, Warzone

**Available Tags:** headshot, sniper, clutch, ace, defuse, flick, build, teamfight, dragon, goal, aerial, long-range, baron, steal, movement, wall-run, edit, spray, operator, gulag, freestyle, smoke, ultimate, quadra, and more

---

## 📋 **Requirements**

- Follow the provided ESLint + Prettier setup
- Handle error states (empty results, API failure, 404 page)
- Write clear commit messages

---

## ✅ **Deliverables**

- Push your changes to a GitHub repo
- Include a README.md with setup instructions, approach explanation, and CMS integration notes

---

*Refer to the main README.md for setup instructions.* 