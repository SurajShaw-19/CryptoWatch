import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {

    const { darkMode, toggleTheme } = useTheme();

    return (

        <button
            onClick={toggleTheme}
            className="text-xl"
        >

            {darkMode ? "🌙" : "☀️"}

        </button>

    );

}

export default ThemeToggle;