import { Context, createContext, Dispatch, ReactNode, SetStateAction, useEffect, useState } from "react";
import type { NextComponent } from "../../types/main";

type Theme = "light" | "dark";
type ThemeContext = {
    theme: Theme;
    toggleTheme: () => void;
};

export const ThemeContext: Context<ThemeContext> = createContext<ThemeContext>(
    {} as ThemeContext
);

export const ThemeProvider: NextComponent<{ children: ReactNode }> = ({ children }: { children: ReactNode }): JSX.Element => {
    const [theme, setTheme]: [Theme, Dispatch<SetStateAction<Theme>>] = useState<Theme>("light");
    const toggleTheme = (): void => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    useEffect((): void => {
        const html: HTMLElement | null = document.querySelector("html");
        if (html) {
            if (theme === "light") {
                if (html.classList.contains("dark")) {
                    html.classList.remove("dark");
                }
            } else if (theme === "dark") {
                if (!html.classList.contains("dark")) {
                    html.classList.add("dark");
                }
            }
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};