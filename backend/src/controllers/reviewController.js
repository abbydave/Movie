const Review = require("../models/Review");

exports.addReview = async (req, res) => {
  const { tmdbId, rating, content } = req.body;

  if (!tmdbId || !rating || !content?.trim()) {
    return res.status(422).json({
      message: "Kindly select a movie, rate and have a review content",
      status: 422,
      data: null,
    });
  }

  const existingReview = await Review.findOne({
    user: req.user._id,
    tmdbId,
  });

  if (existingReview) {
    return res.status(409).json({
      message: "You have already made a review on this movie",
      status: 409,
      data: null,
    });
  }

  const review = await Review.create({
    user: req.user._id,
    tmdbId,
    rating,
    content: content.trim(),
  });

  res.status(201).json({
    message: "Review Succefully added",
    status: 201,
    data: {
      reviewId: review._id,
      tmdbId: review.tmdbId,
      rating: review.rating,
      content: review.content,
      createdAt: review.createdAt,
    },
  });
};

exports.editReview = async (req, res) => {
  const { reviewId } = req.params;
  const content = req.body.content?.trim();
  const { rating } = req.body;

  if (!content && rating === undefined) {
    return res.status(400).json({
      message: "Kindly edit either your rating or the review",
      status: 400,
      data: null,
    });
  }

  if (rating !== undefined && (rating < 1 || rating > 5)) {
    return res.status(400).json({
      message: "Rating must be between 1 and 5.",
      status: 400,
      data: null,
    });
  }

  //  const user = req.user;

  const review = await Review.findOne({
    _id: reviewId,
    user: req.user._id,
  });

  if (!review) {
    return res.status(404).json({
      message: "Review not found",
      status: 404,
      data: null,
    });
  }

  if (content) review.content = content;
  if (rating !== undefined) review.rating = rating;

  review.edited = true;
  
  await review.save();

  return res.status(200).json({
    message: "Review successfully updated",
    status: 200,
    data: {
      reviewId: review._id,
      tmdbId: review.tmdbId,
      rating: review.rating,
      content: review.content,
      updatedAt: review.updatedAt,
    },
  });
};

exports.deleteReview = async (req, res) => {
  const { reviewId } = req.params;
  // const {content, rating} = req

  const review = await Review.findOne({
    _id: reviewId,
    user: req.user._id,
  });

  if (!review) {
    return res.status(404).json({
      message: "Review not found",
      status: 404,
      data: null,
    });
  }

  await Review.findByIdAndDelete({ _id: reviewId }); // Ask Ugo
  // await review.deleteOne(); //recommended

  res.status(200).json({
    message: "Review successfully deleted",
    status: 204,
    data: null,
  });
};

exports.getSingleReview = async (req, res) => {
  const { reviewId } = req.params;

  const review = await Review.findById(reviewId).populate(
    "user",
    "username avatar",
  );

  if (!review) {
    return res.status(404).json({
      message: "Review not found",
      status: 404,
      data: null,
    });
  }

  return res.status(200).json({
    message: "Review retrieved successfully",
    status: 200,
    data: {
      reviewId: review._id,
      tmdbId: review.tmdbId,
      rating: review.rating,
      content: review.content,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt,
    },
  });
};

exports.getAllReviews = async (req, res) => {
  const { tmdbId } = req.params;

  const reviews = await Review.find({ tmdbId }).populate(
    "user",
    "username avatar bio",
  );
  if (reviews.length === 0) {
    return res.status(404).json({
      message: "No review made on this movie yet",
      status: 404,
      data: null,
    });
  }

  return res.status(200).json({
    message: "Reviews retrieved successfully",
    status: 200,
    data: reviews,
  });
};

exports.getMyReviews = async (req, res) => {

  const myReviews = await Review.find({
     user : req.user._id
    }).sort({createdAt: -1}).populate("user",
    "username");     // gpt suggested i sort in descending order(-1)

  if (myReviews.length === 0) {
    return res.status(404).json({
      message: "You have not reviewed any movie",
      status: 404,
      data: null,
    });
  }

  return res.status(200).json({
    message: "Reviews retrieved successfully.",
    status: 200,
    data: myReviews
  });
};
