const { runCode } = require("../services/dockerRunner");
const { getOptimization } = require("../services/pythonAIService");
const Review = require("../models/Review");
const OptimizationMemory = require("../models/OptimizationMemory");

exports.execute = async (req, res) => {
  const { code, language, userId } = req.body;

  const execution = await runCode(code, language);

  const ai = await getOptimization(
    code,
    language,
    execution.error
  );

  await Review.create({
    userId,
    code,
    optimizedCode: ai.optimizedCode,
    language,
    error: execution.error,
    explanation: ai.explanation,
    accuracy: ai.accuracy
  });

  // Save memory for self-improving system
  await OptimizationMemory.findOneAndUpdate(
    { originalSnippet: code.slice(0, 200) },
    {
      originalSnippet: code.slice(0, 200),
      improvedSnippet: ai.optimizedCode,
      language,
      $inc: { timesUsed: 1 }
    },
    { upsert: true }
  );

  res.json({
    output: execution.output,
    error: execution.error,
    ai
  });
};