const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const CONTACTS_FILE_PATH = path.join(__dirname, '..', '..', 'data', 'contacts.json');

// Ensure data folder exists
const dataDir = path.join(__dirname, '..', '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// GET active programs metadata
router.get('/projects', (req, res) => {
  res.json([
    { id: 1, title: 'Sarda Shiksha Abhiyan', category: 'Education', status: 'Active' },
    { id: 2, title: 'Niramoy Health Camps', category: 'Healthcare', status: 'Active' },
    { id: 3, title: 'Swabalamban Women\'s Guild', category: 'Livelihood', status: 'Ongoing' },
    { id: 4, title: 'Amrit Aahar Ration Drive', category: 'Nutrition', status: 'Ongoing' }
  ]);
});

// POST Contact Form
router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide name, email, and message.' });
  }

  const newSubmission = {
    id: Date.now(),
    name,
    email,
    message,
    submittedAt: new Date().toISOString()
  };

  let submissions = [];
  if (fs.existsSync(CONTACTS_FILE_PATH)) {
    try {
      const fileContent = fs.readFileSync(CONTACTS_FILE_PATH, 'utf8');
      submissions = JSON.parse(fileContent);
    } catch (err) {
      submissions = [];
    }
  }

  submissions.push(newSubmission);
  fs.writeFileSync(CONTACTS_FILE_PATH, JSON.stringify(submissions, null, 2), 'utf8');

  console.log(`[Contact Submission] from ${name} (${email}): ${message.slice(0, 50)}...`);
  res.status(201).json({ message: 'Submission saved successfully.' });
});

module.exports = router;
