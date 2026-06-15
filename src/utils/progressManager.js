export function saveProgress(
  category,
  itemId
) {

  const progress =
    JSON.parse(
      localStorage.getItem(
        "learningProgress"
      )
    ) || {};

  if (!progress[category]) {
    progress[category] = [];
  }

  if (
    !progress[category].includes(
      itemId
    )
  ) {
    progress[category].push(itemId);
  }

  localStorage.setItem(
    "learningProgress",
    JSON.stringify(progress)
  );
}

export function getProgress() {

  return (
    JSON.parse(
      localStorage.getItem(
        "learningProgress"
      )
    ) || {}
  );
}