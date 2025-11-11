const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Google Calendar events will appear here' });
});

module.exports = router;
