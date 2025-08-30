// routes/groups.js
const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');
const { authenticate } = require('../middleware/auth');


/**
 * Helper: compute display pic (two letters)
 */
function getDisplayPic(name) {
  const cleaned = (name || '').trim();
  if (cleaned.length === 0) return '';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    // Only one word: take first two letters of the word
    return parts[0].slice(0, 2).toUpperCase();
  }
  // Two or more words: take first letter of first two words
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

/**
 * Auth all routes
 */
router.use(authenticate);

/**
 * GET /api/groups
 * Returns groups for logged in user
 */
router.get('/', async (req, res) => {
  try {
    const db = await readDB();
    const user = db.users.find(u => u.id === req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ groups: user.groups });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching groups' });
  }
});

/**
 * POST /api/groups
 * Body: { name }
 * Validations: name length >= 2, no duplicate names (case-insensitive)
 */
router.post('/', async (req, res) => {
  try {
    const { name, color } = req.body || {};
    console.log('Creating group:', { name, color });
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: 'Group name must be at least 2 characters' });
    }
    if (color && !/^#[0-9A-F]{6}$/i.test(color)) {
      return res.status(400).json({ message: 'Invalid color format. Use hex format (#RRGGBB).' });
    }

    const db = await readDB();
    const user = db.users.find(u => u.id === req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const dup = user.groups.find(g => g.name.toLowerCase() === name.trim().toLowerCase());
    if (dup) return res.status(409).json({ message: 'Group with this name already exists' });

    const newGroup = {
      id: uuidv4(),
      color: color ? color.trim() : null,
      name: name.trim(),
      displayPic: getDisplayPic(name),
      createdAt: new Date().toISOString(),
      notes: []
    };

    user.groups.push(newGroup);
    await writeDB(db);
    res.status(201).json({ group: newGroup });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating group' });
  }
});

/**
 * GET /api/groups/:groupId/notes
 */
router.get('/:groupId/notes', async (req, res) => {
  try {
    const { groupId } = req.params;
    const db = await readDB();
    const user = db.users.find(u => u.id === req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const group = user.groups.find(g => g.id === groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });
     

    res.json({ group });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching notes' });
  }
});

/**
 * POST /api/groups/:groupId/notes
 * Body: { content }
 * Save note with createdAt and updatedAt
 */
router.post('/:groupId/notes', async (req, res) => {
  try {
    const { groupId } = req.params;
    const { content } = req.body || {};
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: 'Note content cannot be empty' });
    }

    const db = await readDB();
    const user = db.users.find(u => u.id === req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const group = user.groups.find(g => g.id === groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const now = new Date().toISOString();
    const note = {
      id: uuidv4(),
      content: content.trim(),
      createdAt: now,
      updatedAt: now
    };
    group.notes.push(note);
    await writeDB(db);
    res.status(201).json({ note });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating note' });
  }
});

/**
 * PUT /api/groups/:groupId/notes/:noteId
 * Body: { content }
 */
router.put('/:groupId/notes/:noteId', async (req, res) => {
  try {
    const { groupId, noteId } = req.params;
    const { content } = req.body || {};
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: 'Note content cannot be empty' });
    }

    const db = await readDB();
    const user = db.users.find(u => u.id === req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const group = user.groups.find(g => g.id === groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const note = group.notes.find(n => n.id === noteId);
    if (!note) return res.status(404).json({ message: 'Note not found' });

    note.content = content.trim();
    note.updatedAt = new Date().toISOString();
    await writeDB(db);
    res.json({ note });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating note' });
  }
});

/**
 * DELETE /api/groups/:groupId/notes/:noteId
 */
router.delete('/:groupId/notes/:noteId', async (req, res) => {
  try {
    const { groupId, noteId } = req.params;
    const db = await readDB();
    const user = db.users.find(u => u.id === req.user.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const group = user.groups.find(g => g.id === groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const idx = group.notes.findIndex(n => n.id === noteId);
    if (idx === -1) return res.status(404).json({ message: 'Note not found' });

    group.notes.splice(idx, 1);
    await writeDB(db);
    res.json({ message: 'Note deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting note' });
  }
});

module.exports = router;
