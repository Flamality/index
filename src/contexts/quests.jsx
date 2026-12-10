import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { Notifications } from "./notifications";
import { account } from "../services/appwrite";

export const Quests = createContext(null);

const defaultQuests = {
  boop: {
    title: "Boop!",
    description: "Click on Mizu at the bottom of the page!",
  },
  copycat: {
    title: "Copycat",
    description: "Copy something from the website.",
  },
  error: {
    title: "Erm...",
    description: "Visit the 404 page.",
  },
  tab: {
    title: "Accessibility",
    description: "Navigate with tab 20 times.",
  },
  search: {
    title: "Search Party",
    description: "Open to Find in Page.",
  },
};

export const QuestsProvider = ({ children }) => {
  const { createNotification } = useContext(Notifications);

  const [quests, setQuests] = useState(defaultQuests);
  const [tabs, setTabs] = useState(0);

  const questsRef = useRef(defaultQuests);

  // Save quests to cookies
  const saveQuests = useCallback((updated) => {
    questsRef.current = updated;
    setQuests(updated);

    document.cookie = `quests=${encodeURIComponent(
      JSON.stringify(updated),
    )}; path=/; max-age=31536000; SameSite=Lax`;
  }, []);

  // Grant a quest
  const grantQuest = useCallback(
    (quest) => {
      if (!defaultQuests[quest]) return;

      const current = questsRef.current;

      if (current[quest]?.rewarded) return;

      const updated = {
        ...current,
        [quest]: {
          ...current[quest],
          rewarded: true,
        },
      };

      saveQuests(updated);

      createNotification(
        "quest",
        defaultQuests[quest].title,
        defaultQuests[quest].description,
      );
    },
    [saveQuests, createNotification],
  );

  // Load quests from cookies
  useEffect(() => {
    const questCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("quests="));

    if (!questCookie) return;

    try {
      const saved = JSON.parse(
        decodeURIComponent(questCookie.substring("quests=".length)),
      );

      const loaded = {
        ...defaultQuests,
        ...saved,
      };

      questsRef.current = loaded;
      setQuests(loaded);
    } catch (error) {
      console.error("Failed to load quests:", error);
    }
  }, []);

  // Quest event listeners
  useEffect(() => {
    const handleCopy = () => {
      grantQuest("copycat");
    };

    const handleKeyDown = (e) => {
      if (e.key === "Tab") {
        setTabs((prev) => {
          const next = prev + 1;

          if (next >= 20) {
            grantQuest("tab");
          }

          return next;
        });
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
        grantQuest("search");
      }
    };

    document.addEventListener("copy", handleCopy);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("copy", handleCopy);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [grantQuest]);

  // Account syncing
  const syncToAccount = () => {
    account.get().then(() => {
      console.log("Syncing quests to account:", questsRef.current);
    });
  };

  const syncFromAccount = () => {
    console.log("Syncing quests from account:", questsRef.current);
  };

  // Reset quests on logout
  const logout = () => {
    const reset = { ...defaultQuests };

    saveQuests(reset);
    setTabs(0);
  };

  return (
    <Quests.Provider
      value={{
        grantQuest,
        syncToAccount,
        syncFromAccount,
        logout,
        quests,
      }}
    >
      {children}
    </Quests.Provider>
  );
};
