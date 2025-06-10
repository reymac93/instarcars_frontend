"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Car } from "../consts";
import { verifyToken } from "../api";

// Define the shape of the context
interface GlobalContextType {
  gMenuOpen: boolean;
  gCarData: Car | any;
  setGCarData: (car: Car | any) => void;
  setGMenuOpen: (open: boolean) => void;
  token: string | null;
  setToken: (token: string | null) => void;
}

// Create the Context with a default value
const GlobalContext = createContext<GlobalContextType>({
  gCarData: {},
  gMenuOpen: false, 
  setGCarData: () => {},
  setGMenuOpen: () => {},
  token: "",
  setToken: () => {},
});

// Provider Props
interface GlobalProviderProps {
  children: ReactNode;
}

// Create the Provider Component
export const GlobalProvider: React.FC<GlobalProviderProps> = ({ children }) => {
  const [gMenuOpen, setGMenuOpen] = useState(false);
  const [gCarData, setGCarData] = useState({});
  const [token, setToken] = useState<string>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      verifyToken(token).then((res) => {
        if (res) {
          setToken(token)
        }
      });
    }
  }, []);

  return (
    <GlobalContext.Provider 
      value={{
        gCarData,
        gMenuOpen, 
        setGCarData,
        setGMenuOpen,
        token,
        setToken 
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

// Custom Hook for accessing the Context
export const useGlobal = (): GlobalContextType => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobal must be used within a GlobalProvider");
  }
  return context;
};