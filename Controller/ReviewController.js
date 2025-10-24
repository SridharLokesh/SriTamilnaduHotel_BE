import Review from './../Models/Reviewschema.js';



// Create a review (already done)
export const createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const newReview = new Review({
      userId: req.user._id, // from JWT middleware
      rating,
      comment,
    });

    const savedReview = await newReview.save();
    res.status(201).json({ message: "Review created", review: savedReview });
  } catch (error) {
    res.status(500).json({ message: "Error creating review", error: error.message });
  }
};

// Get all reviews
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate("userId", "name email");
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Error fetching reviews", error: error.message });
  }
};

// Get a single review by its ID
export const getReviewById = async (req, res) => {
  try {
    const { id } = req.params; // review ID

    const review = await Review.findById(id).populate("userId", "name email");
    if (!review) return res.status(404).json({ message: "Review not found" });

    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: "Error fetching review", error: error.message });
  }
};


// Update a review (only by owner)
export const updateReview = async (req, res) => {
  try {
    const { id } = req.params; // review id
    const { rating, comment } = req.body;

    const review = await Review.findById(id);
    if (!review) return res.status(404).json({ message: "Review not found" });

    // Only the user who created it can update
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only update your own review" });
    }

    review.rating = rating || review.rating;
    review.comment = comment || review.comment;

    const updatedReview = await review.save();
    res.status(200).json({ message: "Review updated", review: updatedReview });
  } catch (error) {
    res.status(500).json({ message: "Error updating review", error: error.message });
  }
};

// Delete a review (only by owner)
export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findById(id);
    if (!review) return res.status(404).json({ message: "Review not found" });

    // Only owner can delete
    if (review.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own review" });
    }

    await review.deleteOne();
    res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting review", error: error.message });
  }
};