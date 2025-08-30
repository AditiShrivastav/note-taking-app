// db.js
const fs = require('fs').promises;
const path = require('path');
const env = require('dotenv').config();
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'db.json');

async function readDB() {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify({ users: [] }, null, 2));
  }
  const raw = await fs.readFile(DB_FILE, 'utf8');
  return JSON.parse(raw);
}

async function writeDB(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

module.exports = { readDB, writeDB };
