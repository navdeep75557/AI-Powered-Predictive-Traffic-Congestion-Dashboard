export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const getCongestionLevel = (score) => {
  if (score >= 75) return "heavy";
  if (score >= 45) return "moderate";
  return "smooth";
};

export const getTrendLabel = (value) => {
  if (value >= 12) return "surging";
  if (value >= 4) return "rising";
  if (value <= -8) return "dropping";
  return "stable";
};
