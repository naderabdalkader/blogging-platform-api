const db = require("./database");

function createPost(post) {
  const now = new Date().toISOString();

  const result = db
    .prepare(
      `
    INSERT INTO posts (title, content, category, tags, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?)
  `,
    )
    .run(
      post.title,
      post.content,
      post.category,
      JSON.stringify(post.tags),
      now,
      now,
    );

  return result.lastInsertRowid;
}

function getAllPosts() {
  const rows = db.prepare("SELECT * FROM posts ORDER BY id").all();

  return rows.map((row) => ({
    ...row,
    tags: JSON.parse(row.tags),
  }));
}

function getPostById(id) {
  const post = db.prepare(`SELECT * FROM posts WHERE id = ?`).get(id);
  if (!post) {
    return;
  } else {
    return { ...post, tags: JSON.parse(post.tags) };
  }
}
function updateById(id,post) {
  //input
  const now = new Date().toISOString();
  if (!post) {
    return;
  } else {
    const result = db.prepare("UPDATE posts SET title = ?, content = ?, category = ?, tags = ?, updatedAt = ? WHERE id = ?").run(
      post.title,
      post.content,
      post.category,
      JSON.stringify(post.tags),
      now,
      id
    );
    return result.changes;
  }
}
function deleteById(id) {
  const result = db.prepare('DELETE FROM posts WHERE id = ?').run(id)
  return result.changes
}
function searchWord(searchWord){
  const pattern = `%${searchWord}%` ;
  const result =db.prepare("SELECT * FROM posts WHERE title LIKE ? OR content LIKE ? OR category LIKE ? ORDER BY id").all(pattern,pattern,pattern)
  return result.map((row) => ({
  ...row,
  tags: JSON.parse(row.tags),
}));
}
function validatePost(post) {
  if(!post.title || typeof post.title !== "string"){
    return "the title required please mr.bossycat"
  }
  if(!Array.isArray(post.tags)){
    return "tag must be array"
  }
  return null;
}

module.exports = { createPost , getAllPosts, getPostById , updateById , deleteById , searchWord , validatePost};
