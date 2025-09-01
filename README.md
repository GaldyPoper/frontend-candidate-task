# Monorepo — Candidate Task

This repository is a starter setup for you to continue development on.
It simulates the environment we use at Monorepo and is designed to evaluate your skills in Next.js, TypeScript, SCSS, API integration, and general frontend architecture.

---

## 📦 Monorepo Structure

```
monorepo/
├── lerna.json
├── package.json
├── .eslintrc.js        # ESLint configuration
├── .prettierrc         # Prettier configuration
├── packages/
│   ├── web/       # Next.js + TypeScript frontend
│   ├── api/       # Express API serving highlights (demo data)
│   └── shared/    # Shared TypeScript types
```

---

## 🚀 Getting Started

### Install Dependencies

```bash
yarn install
```

### Run API

```bash
cd packages/api
yarn dev
# API runs on http://localhost:4000/api/highlights
```

### Run Web (Next.js frontend)

```bash
cd packages/web
yarn dev
# Frontend runs on http://localhost:3000
```

### Run Both (from root)

```bash
# Run both API and web in parallel
yarn dev
```

Or run them separately:
```bash
# Run API only
yarn dev:api

# Run web only  
yarn dev:web
```

---

## ✅ **Verify Everything is Working**

After running the services, you should be able to access:

- **Frontend**: http://localhost:3000
- **API Health Check**: http://localhost:4000/api/health
- **Highlights API**: http://localhost:4000/api/highlights

---

---

## 📋 Next Steps

**📋 For detailed task requirements, see [TASK_DETAILS.md](./TASK_DETAILS.md)**

This document contains:
- Complete task breakdown and requirements
- API documentation and endpoints
- Technical specifications and examples
- Coding standards and accessibility guidelines
- Demo data information


