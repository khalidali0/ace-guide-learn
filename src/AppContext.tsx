import { createContext, useContext, useState, ReactNode } from "react";
import type { Lang } from "./data/i18n";

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  role: "visitor" | "student" | "researcher" | null;
  setRole: (r: AppState["role"]) => void;
}

const AppContext = createContext<AppState>({
  lang: "ar",
  setLang: () => {},
  role: null,
  setRole: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [role, setRole] = useState<AppState["role"]>(null);

  function setLang(l: Lang) {
    setLangState(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }

  return (
    <AppContext.Provider value={{ lang, setLang, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
