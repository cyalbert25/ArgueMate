export function selectContrastingOptionByDistance(options, userAnswer, questionNumber) {
  if (!Array.isArray(options) || options.length <= 1) {
    return "No alternative options available";
  }

  const userCoords = getCoordinates(questionNumber, userAnswer);

  // build array of { option, distance }
  const withDistance = options
    .map(option => {
      const text = extractText(option);
      return { option, text };
    })
    .filter(({ text }) => {
      const keep = text !== userAnswer;
      return keep;
    })
    .map(({ option, text }) => {
      const optionCoords = getCoordinates(questionNumber, text);
      const distance = calculateDistance(userCoords, optionCoords);
      return { option, distance };
    });

  if (withDistance.length === 0) {
    return "No alternative options available";
  }

  // pick the one with max distance
  withDistance.sort((a, b) => b.distance - a.distance);
  return withDistance[0].option;
}