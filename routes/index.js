var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', async function(req, res, next) {
  try {
// 1. Fetch Menu Items
req.db.query('SELECT * FROM menu_items WHERE is_available = 1', (err, menuResults) => {
  if (err) {
    console.error('Error fetching menu:', err);
  return next(err);
}

// 2. Fetch Recent Comments
req.db.query('SELECT * FROM customer_comments ORDER BY submission_date DESC LIMIT 5', (err, commentResults) => {
  if (err) {
    console.error('Error fetching comments:', err);
  return next(err);
}

// 3. Render the landingPage
res.render('landingPage', { 
title: 'Downtown Donuts', 
menuItems: menuResults, 
comments: commentResults 
    });
  });
});

} catch (error) {
  console.error('System error:', error);
  next(error);
  }
});

/* POST new comment. */
router.post('/submit-comment', function (req, res, next) {
const { name, comment } = req.body; 
try {
// Defaulting rating to 5
const query = 'INSERT INTO customer_comments (customer_name, comment_text, rating) VALUES (?, ?, 5)';
req.db.query(query, [name, comment], (err, results) => {
  if (err) {
    console.error('Error posting comment:', err);
  return res.status(500).send('Error posting comment');
  }
// Refresh the page to show the new comment
  res.redirect('/');
});

} catch (error) {
  console.error('Error posting comment:', error);
  res.status(500).send('Error posting comment');
  }
});

module.exports = router;