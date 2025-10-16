const Review = require('../models/Review');
const Book = require('../models/Book');
const User = require('../models/User');

exports.addReviewService = async (userId, bookId, rating, comment) => {
  // Validate rating
  if (rating < 1 || rating > 5) {
    throw new Error('invalid_rating');
  }

  // Check if user already reviewed this book
  const existingReview = await Review.findOne({ user: userId, book: bookId });
  if (existingReview) {
    throw new Error('already_reviewed');
  }

  // Check if book exists
  const book = await Book.findById(bookId);
  if (!book) {
    throw new Error('Book not found');
  }

  // Create new review
  const review = new Review({
    user: userId,
    book: bookId,
    rating,
    comment
  });

  await review.save();
  
  // Populate user and book data
  await review.populate('user', 'fullname email');
  await review.populate('book', 'title author');

  return review;
};

exports.getBookReviewsService = async (bookId) => {
  const reviews = await Review.find({ book: bookId })
    .populate('user', 'fullname email')
    .populate('book', 'title author')
    .sort({ createdAt: -1 });

  return reviews;
};

exports.editReviewService = async (userId, bookId, reviewId, rating, comment) => {
  // Validate rating
  if (rating < 1 || rating > 5) {
    throw new Error('invalid_rating');
  }

  const review = await Review.findOneAndUpdate(
    { _id: reviewId, user: userId, book: bookId },
    { rating, comment },
    { new: true }
  ).populate('user', 'fullname email').populate('book', 'title author');

  if (!review) {
    throw new Error('not_found');
  }

  return review;
};

exports.deleteReviewService = async (userId, bookId, reviewId) => {
  const review = await Review.findOneAndDelete({
    _id: reviewId,
    user: userId,
    book: bookId
  });

  if (!review) {
    throw new Error('not_found');
  }

  return review;
};
