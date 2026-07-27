"use client";

import { createContext, useContext, useEffect, useState } from "react";

const SavedContext = createContext(null);
const STORAGE_KEY = "savedOpportunities";

function loadSavedOpportunities() {
  if (typeof window === "undefined") return [];

  try {
    const savedData = window.localStorage.getItem(STORAGE_KEY);
    const parsed = savedData ? JSON.parse(savedData) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

export function SavedProvider({ children }) {
  const [savedOpportunities, setSavedOpportunities] = useState(loadSavedOpportunities);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedOpportunities));
  }, [savedOpportunities]);

  function saveOpportunity(opportunity) {
    setSavedOpportunities((current) =>
      current.some((item) => item.id === opportunity.id)
        ? current
        : [...current, opportunity],
    );
  }

  function removeSavedOpportunity(id) {
    setSavedOpportunities((current) => current.filter((item) => item.id !== id));
  }

  function isSaved(id) {
    return savedOpportunities.some((item) => item.id === id);
  }

  return (
    <SavedContext.Provider
      value={{ savedOpportunities, saveOpportunity, removeSavedOpportunity, isSaved }}
    >
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const context = useContext(SavedContext);
  if (!context) throw new Error("useSaved must be used inside SavedProvider");
  return context;
}
