export function exportUserData(userData) {
  const csv = `
Level,${userData.level}
EXP,${userData.exp}
Quiz Best Score,${userData.quizBestScore}
Game Best Score,${userData.gameBestScore}
Study Time,${userData.totalStudyTime}
`;

  const blob = new Blob(
    [csv],
    {
      type: "text/csv",
    }
  );

  const url =
    window.URL.createObjectURL(
      blob
    );

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    "basketball-iq-data.csv";

  link.click();

  window.URL.revokeObjectURL(
    url
  );
}