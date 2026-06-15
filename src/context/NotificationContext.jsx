import {
  createContext,
  useContext,
  useState,
} from "react";

const NotificationContext =
  createContext();

export function NotificationProvider({
  children,
}) {
  const [message, setMessage] =
    useState("");

  function showNotification(text) {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  return (
    <NotificationContext.Provider
      value={{
        showNotification,
      }}
    >
      {children}

      {message && (
        <div
          className="
          fixed
          top-5
          right-5
          bg-orange-500
          text-white
          px-6
          py-4
          rounded-2xl
          shadow-lg
          z-50
          "
        >
          {message}
        </div>
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  return useContext(
    NotificationContext
  );
}