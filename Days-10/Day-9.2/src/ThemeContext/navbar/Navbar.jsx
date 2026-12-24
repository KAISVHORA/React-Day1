import { useTheme } from "../context/ThemeContext"

function Navbar() {
    const { theme, toggleTheme } = useTheme();
    return (
        <div className="container-Bg">
        <h1>Theme:- {theme}</h1>
            <button className="h-[100px] w-[100px] cursor-pointer rounded-[50%] border-2 border-gray-900 bg-white text-[25px]" onClick={toggleTheme}>
                {theme === "light" ? "🌙" : "☀️"}
            </button>
        </div>
    )
}

export default Navbar