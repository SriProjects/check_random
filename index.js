function checkRandom(max) {
  if (typeof max !== "number" || max < 0) {
    throw new Error("Please provide a non-negative integer.");
  }
  return Math.floor(Math.random() * (max + 1));
}

module.exports = checkRandom