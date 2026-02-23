import axios from "axios";
import Review from "../models/Review.js";

export const analyzeCode = async (req, res) => {
  try {
    const { code, language, error } = req.body;

    const response = await axios.post(
      `${process.env.ML_BACKEND_URL}/analyze`,
      { code, language, error }
    );

    const data = response.data;

    const review = await Review.create({
      userId: req.user._id,
      code,
      language,
      optimizedCode: data.optimizedCode,
      issues: data.issues,
      complexity: data.complexity,
      accuracy: data.accuracy,
    });

    res.json(review);
  } catch {
    res.status(500).json({ message: "Analysis failed" });
  }
};

export const debugCode = async (req, res) => {
  const response = await axios.post(
    `${process.env.ML_BACKEND_URL}/debug`,
    req.body
  );

  res.json(response.data);
};

export const getHistory = async (req, res) => {
  const reviews = await Review.find({ userId: req.user._id }).sort({
    createdAt: -1,
  });

  res.json(reviews);
};