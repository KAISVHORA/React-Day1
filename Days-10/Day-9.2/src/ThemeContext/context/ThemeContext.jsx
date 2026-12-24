import { createContext, useContext, useEffect, useState } from "react";
export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(
        () => localStorage.getItem("theme") ?? "light");


    useEffect(() => {
        localStorage.setItem("theme", theme);
        document.documentElement.dataset.theme = theme;  // <html data-theme="dark"></html>
    }, [theme]);


    function toggleTheme() {
        setTheme((current) => (current === "light" ? "dark" : "light"));
    }

    return (
        <>
            <ThemeContext.Provider value={{ theme, toggleTheme }}>
                {children}
            </ThemeContext.Provider>
        </>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if(context === null) {
        throw new Error("useTheme must be used inside <ThemeProvider>")
    };

    return context;
}