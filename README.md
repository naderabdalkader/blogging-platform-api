# Blogging Platform API

A RESTful CRUD API for a personal blogging platform, built with raw Node.js (no libraries) and SQLite via the built-in `node:sqlite` module.

## Run

```bash
node src/server.js
```

The server listens on http://localhost:3000 and creates `blog.db` automatically.

Open http://localhost:3000 in your browser for the dark web UI (list, search, create, edit and delete posts).

## Endpoints

- `POST /posts` — create a post (`title`, `content`, `category`, `tags`)
- `GET /posts` — list all posts
- `GET /posts?term=tech` — search title, content, and category
- `GET /posts/:id` — get one post
- `PUT /posts/:id` — update a post
- `DELETE /posts/:id` — delete a post

Invalid bodies return `400`, missing posts return `404`.
