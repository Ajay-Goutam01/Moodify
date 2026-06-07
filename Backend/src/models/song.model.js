const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },

    posterUrl: {
      type: String,
      default: "",
    },

    title: {
      type: String,
      required: true,
    },

    mood: {
      type: String,
      enum: {
        values: ["happy", "sad", "neutral", "surprised"],
        message: "{VALUE} is not supported",
      },
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const songModel = mongoose.model("Song", songSchema);

module.exports = songModel;
