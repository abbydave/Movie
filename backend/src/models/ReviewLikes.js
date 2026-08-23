const { Schema, default: mongoose } = require("mongoose");

const reviewLikeSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId, 
      ref: "Review", // basically referring to the review model
      required: true,
    },

    review: {
      type: Schema.Types.ObjectId, 
      ref: "User", // basically referring to the user model
      required: true,
    },

  },

  {
    timestamps: true, // so i don't have to manually be updating date at which it was created or updated i.e createdAt/updatedAt
  },
);

// Use index to ensure that a user can only like a review once

reviewLikeSchema.index(
    {user: 1, review: 1},
    {unique: true}, // the combination of  a user and a review id must be unique to ensure a user likes a review only once
)



module.exports = mongoose.model("reviewLike", reviewLikeSchema)
