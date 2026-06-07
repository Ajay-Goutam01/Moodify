import { useState } from "react";
import { AuthContext } from "./auth-context";
import {
  login,
  register,
  logout,
} from "./services/auth.api";

export const AuthProvider = ({ children }) => {
 const [user, setUser] = useState(() => {
  try {
    const savedUser = localStorage.getItem("user");

    if (!savedUser || savedUser === "undefined") {
      return null;
    }

    return JSON.parse(savedUser);
  } catch (error) {
    console.error(error);
    return null;
  }
});

  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email, password) => {
    setIsLoading(true);

    try {
      const userData = await login(email, password);

      setUser(userData.User); // Update user state

      localStorage.setItem(
        "user",
        JSON.stringify(userData.User)  // Save user data to local storage
      );

      return userData;
    } catch (error) {
      console.error("Login Error:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (
    username,
    email,
    password
  ) => {
    setIsLoading(true);

    try {
      const userData = await register(
        username,
        email,
        password
      );

      return userData;
    } catch (error) {
      console.error("Register Error:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();

  

      localStorage.removeItem("user");
      
      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        handleLogin,
        handleRegister,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
