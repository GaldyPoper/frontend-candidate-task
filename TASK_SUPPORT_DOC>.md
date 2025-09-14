# 👍 Like/Unlike Integration with Headless CMS

This document explains how the **like/unlike** feature is currently implemented and how to integrate it with a **headless CMS** (Strapi for example).

---

## 1. Current Implementation

At the moment, likes are stored in a local JSON file via utility functions:

- `readData()` → loads all highlights from a JSON file.
- `writeData()` → saves updated highlights back to the JSON file.
- `/api/highlights/:id/like` → increments the `likes` field for selected item based on item id.
- `/api/highlights/:id/unlike` → decrements the `likes` field for selected item based on item id. If current likes count is 0 (or non existing) decrement is not possible.

## 2. Headless CMS integration

When it comes to integrating to headless CMS (like Strapi), I expect all the data about game to be managed through CMS, and therefore it will be required to call API provided by CMS.

From impementation point of view, it will mean (at best case scenario), replace API endpoint inside 'Likes.tsx' to one used by CMS chosen.

I used Strapi in the past, and it provides simple (JSON like) data structure, where simple CRUD operations work well, so I don't expect any problems if this type of headless CMS is selected.
