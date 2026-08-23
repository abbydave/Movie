const { Schema, default: mongoose } = require("mongoose");

const reviewSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId, // this creates a relationship between this and the user document, hence Ican store the id of the user here
      ref: "User", // basically referring to the user model
      required: true,
    },

    tmdbId: {
      type: Number,
      required: true,
    },

    rating: {
      // do i want this to be requtred?
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

    // so we are using count so it's easy to track and update when a user likes and unlike a review or when they comment on a review

    likeCount: {
      type: Number,
      default: 0,
    },

    commentCount: {
      type: Number,
      default: 0,
    },

    edited: {
      type: Boolean,
      default: false,
    },
  },

  {
    timestamps: true, // so i don't have to manually be updating date at which it was created or updated i.e createdAt/updatedAt
  },
);

// Use index to ensure that a user can only review a movie once

reviewSchema.index(
    {user: 1, tmdbId: 1},
    {unique: true}, // the combination of  a user and a movie id must be unique to ensure a user reviews a movie only once
)



module.exports = mongoose.model("Review", reviewSchema)
