/* this file must be work as the controler and server side and main app */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
//is to get the node http object to make the file work on server or to create a new server i don't know approximotly like that
const {
  getAllPosts,
  getPostById,
  createPost,
  updateById,
  deleteById,
  searchWord,
  validatePost
} = require("./postsRepository");
// is to require functions which will do the logic of the app from the service or repository app here name doesn't matter
function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}
//this function is used to make the sentences less instead of spicfying the three properties of res object every time
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost:3000");
  //is to get the data from the url this gets an object of data from the url it has req.url which starts with any thing after the port
  //and the base route in the second argument
  if (req.method === "GET" && url.pathname === "/posts") {
    const word = url.searchParams.get("term");
    if(word){
    const execute = searchWord(word)
    if (execute.length === 0) {
      res.statusCode = 404
      res.end("not found")
      return;
    }
    sendJson(res,200,execute)
    return;
  }
    sendJson(res, 200, getAllPosts());
    return;
    //this route gets all posts from the method get all posts and send them to the client side as a stringyfy witch is wroking insted of us perfect
  } else if (req.method === "GET" && url.pathname.startsWith("/posts/")) {
    const id = Number(url.pathname.split("/")[2]);
    const post = getPostById(id);

    if (!post) {
      sendJson(res, 404, { error: "Post not found" });
      return;
    }

    sendJson(res, 200, post);
    return;
  } else if (req.method === "POST" && url.pathname === "/posts") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      let post;
      try {
        post = JSON.parse(body);
      } catch (error) {
        sendJson(res,400,{error:"Invalid Json"})
        return;
      }
      const error = validatePost(post);
      if (error) {
        sendJson(res, 400, { error });
        return;
      }
      const success = createPost(post);
      sendJson(res, 201, getPostById(success));
    });
    return;
  } else if (req.method === "PUT" && url.pathname.startsWith("/posts/")) {
    const id = Number(url.pathname.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      let post;
      try {
        post = JSON.parse(body);
      } catch (error) {
        sendJson(res, 400, { error: "Invalid JSON" });
        return;
      }
      const error = validatePost(post);
      if (error) {
        sendJson(res, 400, { error });
        return;
      }
      const success = updateById(id, post);
      if (success === 0) {
        sendJson(res, 404, { error: "Post not found" });
        return;
      }
      sendJson(res, 200, getPostById(id));
      res.end()
    });
    return;
  } else if (req.method === "DELETE" && url.pathname.startsWith("/posts/")) {
    const id = Number(url.pathname.split("/")[2]);
    const success = deleteById(id);
    if (success === 0) {
      sendJson(res, 404, { error: "Post not found" });
      return;
    }
    res.statusCode = 204;
    res.end();
    return;
  } else if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
    // Serve the web UI (public/index.html) from the same server.
    fs.readFile(path.join(__dirname, "..", "public", "index.html"), (err, page) => {
      if (err) {
        sendJson(res, 404, { error: "Not found" });
        return;
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(page);
    });
    return;
  }
  sendJson(res, 404, { error: "Not found" });
});
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
