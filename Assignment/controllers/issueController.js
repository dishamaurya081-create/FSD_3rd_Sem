const mongoose = require('mongoose');
const Book = require('../models/Book');
const Issue = require('../models/Issue');

// POST /api/issues - Issue a book
exports.issueBook = async (req, res) => {
  try {
    const { studentName, bookId } = req.body;

    if (!studentName || !bookId) {
      return res.status(400).json({ message: 'studentName and bookId are required' });
    }

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ message: 'Invalid bookId format' });
    }

    // Rule 1: A book can be issued only if it exists and has at least 1 copy
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    if (book.copies < 1) {
      return res.status(400).json({ message: 'No copies available to issue' });
    }

    // Create issue record
    const issue = await Issue.create({ studentName, bookId });

    // Rule 2: Issuing a book reduces its copies by 1
    book.copies -= 1;
    await book.save();

    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/issues - Get all issue records with book details
exports.getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate('bookId');
    res.status(200).json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PUT /api/issues/:id/return - Return a book
exports.returnBook = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }

    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue record not found' });
    }

    // Rule 4: A book that is already returned cannot be returned again
    if (issue.status === 'Returned') {
      return res.status(400).json({ message: 'This book has already been returned' });
    }

    // Rule 3: Returning a book increases its copies by 1 and sets status to Returned
    issue.status = 'Returned';
    await issue.save();

    const book = await Book.findById(issue.bookId);
    if (book) {
      book.copies += 1;
      await book.save();
    }

    res.status(200).json({ message: 'Book returned successfully', issue });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
