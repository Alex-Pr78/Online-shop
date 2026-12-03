export const StarRating = ({ rating = 0 }) => {
 
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));

  const fullStars = Math.floor(safeRating);
  const hasHalf = safeRating - fullStars >= 0.5;
  const stars = [];

  for (let i = 0; i < fullStars; i++) stars.push('★');
  if (hasHalf) stars.push('★');

  const empty = 5 - stars.length;
  for (let i = 0; i < empty; i++) stars.push('☆');

  return <span>{stars.join('')} {safeRating}</span>;
};