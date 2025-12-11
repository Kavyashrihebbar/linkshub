const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const profiles = {}; // in-memory storage

// Create or update profile
app.post('/profile', (req, res) => {
  const { slug, name, bio, links } = req.body;

  if (!name || !bio || !links || !Array.isArray(links)) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const profileSlug = slug || nanoid(8);

  profiles[profileSlug] = { slug: profileSlug, name, bio, links };

  res.json(profiles[profileSlug]);
});

// Fetch profile by slug
app.get('/profile/:slug', (req, res) => {
  const profile = profiles[req.params.slug];
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json(profile);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
