import { useTheme } from "../hooks/useTheme"
import CartLink from "./CartLink"

function Navbar() {
    const {theme, toggleTheme} = useTheme();
    return (
        <nav
            className={`mx-auto flex max-w-[80%] items-center justify-around gap-4 rounded-[15px] border-2 border-solid border-orange-500 p-[10px] text-center shadow-[0_0_10px_white] ${
                theme === "dark" ? "bg-black text-white" : "bg-white text-black"
            }`}
        >
            <span
                className={`rounded-[10px] border border-solid px-[15px] py-[8px] text-center ${
                    theme === "dark" ? "border-white" : "border-black"
                }`}
            >
                Current theme: {theme}
            </span>
            <CartLink />
            <button
                className={`rounded-[10px] border border-solid px-[15px] py-[8px] text-center ${
                    theme === "dark" ? "border-white" : "border-black"
                }`}
                onClick={toggleTheme}
            >
                {theme === "light" ? "🌙 Dark" : " ☀️ SUN"}
            </button>
        </nav>
    )
}

export default Navbar