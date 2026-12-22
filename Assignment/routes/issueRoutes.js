const express = require('express');
const router = express.Router();
const {
  issueBook,
  getAllIssues,
  returnBook,
} = require('../controllers/issueController');

router.post('/', issueBook);
router.get('/', getAllIssues);
router.put('/:id/return', returnBook);

module.exports = router;
