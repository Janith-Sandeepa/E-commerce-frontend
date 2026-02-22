export const getRandomRating = (id) => {
  const seed = id
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  const rating = (seed % 15 + 35) / 10; // 3.5 – 5.0
  const reviews = (seed % 490) + 10;   // 10 – 500

  return {
    rating: rating.toFixed(1),
    reviews
  };
};
