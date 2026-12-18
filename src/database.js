const path = require("node:path");
//to build filepath properly depends on the operating system 
const { DatabaseSync } = require("node:sqlite");
//data base syns node:sqlite is to define a new db
const dbPath = path.join(__dirname, "..", "blog.db");
// this path gets the path of the database file first argument means to use the current directory
//second means take a step back in the file 
//third means get the blog.db and it will create database file if not exist
const db = new DatabaseSync(dbPath);
//db is to create the new data base and define it's file in it's argument 

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY,
    title TEXT,
    content TEXT,
    category TEXT,
    tags TEXT,
    createdAt TEXT,
    updatedAt TEXT
  )
`);
//this command is to define a new table in the db db.exec(is to do a new command in the data base)
module.exports = db;
//this makes the file allowed to other files to require it