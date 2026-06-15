import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

const defaultUserData = {
  level: 1,
  exp: 0,
  totalStudyTime: 0,
  quizBestScore: 0,
  gameBestScore: 0,
};

export function UserProvider({ children }) {
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem("userData");

    return saved
      ? JSON.parse(saved)
      : defaultUserData;
  });

  useEffect(() => {
    localStorage.setItem(
      "userData",
      JSON.stringify(userData)
    );
  }, [userData]);

  return (
    <UserContext.Provider
      value={{
        userData,
        setUserData,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}