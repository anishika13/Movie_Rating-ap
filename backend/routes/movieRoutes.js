const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");
const Review = require("../models/Review");

router.get("/", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

router.get("/:id", async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  const reviews = await Review.find({ movieId: req.params.id });
  res.json({ movie, reviews });
});


router.post("/", async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    await newMovie.save();
    res.status(201).json(newMovie);
  } catch (err) {
    res.status(400).json({ error: "Failed to add movie" });
  }
});


router.post("/:id/review", async (req, res) => {
  const review = new Review({ ...req.body, movieId: req.params.id });
  await review.save();
  res.json(review);
});
router.delete("/:id", async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    await Review.deleteMany({ movieId: req.params.id }); // also delete related reviews
    res.json({ message: "Movie deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete movie" });
  }
});
router.delete("/review/:reviewId", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.reviewId);
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete review" });
  }
});


module.exports = router;
