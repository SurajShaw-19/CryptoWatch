import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

function Navbar() {
    const { darkMode, toggleTheme } = useTheme();

    return (
        <header
            className={`sticky top-0 z-50 backdrop-blur-lg border-b transition-all duration-300 ${
                darkMode
                    ? "bg-slate-950/80 border-slate-800"
                    : "bg-white/80 border-slate-200"
            }`}
        >
            <div className="max-w-7xl mx-auto h-18 px-6 flex items-center justify-between">
                {/* Logo */}
                <NavLink
                    to="/"
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        C
                    </div>

                    <div>
                        <h1
                            className={`text-xl font-bold ${
                                darkMode ? "text-white" : "text-slate-900"
                            }`}
                        >
                            CryptoWatch
                        </h1>

                        <p
                            className={`text-xs ${
                                darkMode ? "text-slate-400" : "text-slate-500"
                            }`}
                        >
                            Real-Time Crypto Tracker
                        </p>
                    </div>
                </NavLink>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    <NavItem to="/" text="Home" />
                    <NavItem to="/markets" text="Markets" />
                    <NavItem to="/features" text="Features" />
                </nav>

                {/* Right Side */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition duration-300 ${
                            darkMode
                                ? "bg-slate-800 hover:bg-slate-700"
                                : "bg-slate-100 hover:bg-slate-200"
                        }`}
                    >
                        {darkMode ? (
                            <Sun size={20} />
                        ) : (
                            <Moon size={20} />
                        )}
                    </button>

                    <NavLink
                        to="/login"
                        className={`hidden sm:block px-5 py-2 rounded-xl font-medium transition duration-300 ${
                            darkMode
                                ? "text-white hover:text-blue-400"
                                : "text-slate-800 hover:text-blue-600"
                        }`}
                    >
                        Login
                    </NavLink>

                    <NavLink
                        to="/register"
                        className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-medium transition duration-300 shadow-lg"
                    >
                        Sign Up
                    </NavLink>
                </div>
            </div>
        </header>
    );
}

function NavItem({ to, text }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `relative font-medium transition duration-300 ${
                    isActive
                        ? "text-blue-600"
                        : "text-slate-500 hover:text-blue-600"
                }`
            }
        >
            {text}
        </NavLink>
    );
}

export default Navbar;