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

# General comments

Given the scope of exercise, I had to rush through to it a little, therefore I do acknowledge it's not my best work. Things I was trying to achieve while working on the task:

- duplicate code - I was trying to re-use common components, but I do realise there is room for improvement still, and with some extra time I could refactor what I did to better quality code;
- I was trying to use same project structure as offered at the start - components inside component folder, styles - inside styles etc. I create new folder for hooks, to split some re-usable logic;
- I tried not to spend to much time on styling - I like when things look neat and normally I put some effort on how final product looks on multiple devices/screens, but not this time, I did minimal required to achieve what was asked in the task;
- I did not do secondary UI components (like loading screens, skeletons and error screens);
- I aknowledge, that error handling can be improved too, but also, due to lack of time I did minimum (or almost nothing) on that front;
- I did not go into Bonus Features (Optional) section, but here is short breakdown, how I feel about tasks on that section:
  - 🔄 Add a GraphQL endpoint in the API
    KR: I never had to add GraphQL endpoint myself, so I wanted to try it. It seems like straight forward task, but maybe next time I can try it. In general, I'm confident in using GraphQL, I built couple of projects, where I used Srapi Headless CMS and I used GraphQL to fetch/update data on the frontend (both project were 99% CMS editable);
  - 🔄 Use Next.js ISR/SSG for the highlights page
    KR: This is mattter of configuring Next.js properly, with their documentation at hand, I believe this wouldn't be a hard task too;
  - 🔄 Add Cypress tests for navigation + filters
    KR: Proabably task, that would take me longer. In general, I take testing seriously, but I didn't use Cypress that much. I'm familiar with cyntax on high level, but more confident writing test using vitest / playwright;
  - 🔄 Dockerize the project
    KR: should not be a big problem, I'm quite confident with Docker
  - 🔄 Show performance profiling
    KR: Perhaps, the task I know least about. I would like to learn about it, but on all my projects so far, I did not have to deal with performance tuning to much (probably, because they were amazing as is 🙂 ).
