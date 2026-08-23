const Review = require("../models/Review");
const ReviewLikes = require("../models/ReviewLikes");

exports.likeReview = async (req, res) => {
  const { reviewId } = req.params;

  const review = await Review.findById(reviewId);

  if (!review) {
    return res.status(404).json({
      message: "Review not found",
      status: 404,
      data: null,
    });
  }

  const liked = await ReviewLikes.findOne({
    user: req.user._id,
    review: reviewId,
  });

  if (liked) {
    return res.status(409).json({
      message: "You have already liked this review",
      status: 409,
      data: null,
    });
  }

  await ReviewLikes.create({
    user: req.user._id,
    review: reviewId,
  });

  // review.likeCount++;

  // await review.save();

 const updatedReview = await Review.findByIdAndUpdate(
    reviewId,
    {
        $inc: {
            likeCount: 1
        }
    },
    {returnDocument: "after"}
);
console.log(updatedReview.likeCount);

  res.status(201).json({
    message: "Review Successfully liked",
    status: 201,
    data: {
  reviewId: updatedReview._id,
  likeCount: updatedReview.likeCount,
}
  });
};

exports.unlikeReview = async (req, res) => {
  const { reviewId } = req.params;

  const review = await Review.findById(reviewId);

  if (!review) {
    return res.status(404).json({
      message: "Review not found",
      status: 404,
      data: null,
    });
  }

  const liked = await ReviewLikes.findOne({
    user: req.user._id,
    review: reviewId,
  });

  if (!liked) {
    return res.status(409).json({
      message: "You did not like this review",
      status: 409,
      data: null,
    });
  }

  await ReviewLikes.findOneAndDelete({
    user: req.user._id,
    review: reviewId,
  })

   review.likeCount--;

  await review.save();

  return res.status(200).json({
    message: "Like successfully removed",
    status: 204,
    data: null,
  });
};
