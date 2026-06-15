const USER_DATA_KEY = "userData";
const STUDY_HISTORY_KEY = "studyHistory";

export const defaultUserData = {
  level: 1,
  exp: 0,
  totalStudyTime: 0,
  quizBestScore: 0,
  gameBestScore: 0,
};

export const storageService = {
  getUserData() {
    const data = localStorage.getItem(USER_DATA_KEY);

    return data
      ? JSON.parse(data)
      : defaultUserData;
  },

  saveUserData(userData) {
    localStorage.setItem(
      USER_DATA_KEY,
      JSON.stringify(userData)
    );
  },

  getStudyHistory() {
    const history = localStorage.getItem(
      STUDY_HISTORY_KEY
    );

    return history
      ? JSON.parse(history)
      : [];
  },

  saveStudyHistory(history) {
    localStorage.setItem(
      STUDY_HISTORY_KEY,
      JSON.stringify(history)
    );
  },
};