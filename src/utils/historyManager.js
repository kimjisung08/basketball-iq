export function addHistory(title) {
  const history =
    JSON.parse(
      localStorage.getItem(
        "studyHistory"
      )
    ) || [];

  history.unshift({
    title,
    date:
      new Date().toLocaleDateString(),
  });

  localStorage.setItem(
    "studyHistory",
    JSON.stringify(
      history.slice(0, 10)
    )
  );
}

export function getHistory() {
  return (
    JSON.parse(
      localStorage.getItem(
        "studyHistory"
      )
    ) || []
  );
}