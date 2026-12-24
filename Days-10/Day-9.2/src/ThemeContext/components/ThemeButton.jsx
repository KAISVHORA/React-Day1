import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"


function ThemeButton() {
    const {theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div>
            <button onClick={toggleTheme}>
                switch to {theme === "light" ? "dark" : "light"} mode
            </button>
        </div>
    );
}

export default ThemeButton