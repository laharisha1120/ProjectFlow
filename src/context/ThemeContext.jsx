
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const ThemeContext = createContext(null);

const defaultPreferences = {
    theme: "light",
    accentColor: "blue",
    compactMode: true,
};

const validThemes = ["light", "dark", "system"];

const validAccentColors = [
    "blue",
    "green",
    "purple",
    "red",
    "orange",
];

const STORAGE_KEY = "projectflow-preferences";

// Validate saved preferences
function getSavedPreferences() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return defaultPreferences;
        }

        const parsed = JSON.parse(saved);

        return {
            theme: validThemes.includes(parsed.theme)
                ? parsed.theme
                : defaultPreferences.theme,

            accentColor: validAccentColors.includes(parsed.accentColor)
                ? parsed.accentColor
                : defaultPreferences.accentColor,

            compactMode:
                typeof parsed.compactMode === "boolean"
                    ? parsed.compactMode
                    : defaultPreferences.compactMode,
        };
    } catch {
        return defaultPreferences;
    }
}

export function ThemeProvider({ children }) {

    // Load saved preferences
    const [preferences, setPreferences] = useState(
        getSavedPreferences
    );

    const [systemDark, setSystemDark] = useState(() => {
        return window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;
    });

    const {
        theme,
        accentColor,
        compactMode,
    } = preferences;

    // Update theme
    const setTheme = (value) => {
        if (!validThemes.includes(value)) return;

        setPreferences((prev) => ({
            ...prev,
            theme: value,
        }));
    };

    // Update accent color
    const setAccentColor = (value) => {
        if (!validAccentColors.includes(value)) return;

        setPreferences((prev) => ({
            ...prev,
            accentColor: value,
        }));
    };

    // Update compact mode
    const setCompactMode = (value) => {
        if (typeof value !== "boolean") return;

        setPreferences((prev) => ({
            ...prev,
            compactMode: value,
        }));
    };

    // Detect system theme changes
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-color-scheme: dark)"
        );

        const handleSystemTheme = (event) => {
            setSystemDark(event.matches);
        };

        setSystemDark(mediaQuery.matches);

        mediaQuery.addEventListener(
            "change",
            handleSystemTheme
        );

        return () => {
            mediaQuery.removeEventListener(
                "change",
                handleSystemTheme
            );
        };
    }, []);

    // Determine actual theme
    const isDark =
        theme === "dark" ||
        (theme === "system" && systemDark);

    // Apply preferences to application
    useEffect(() => {
        const root = document.documentElement;

        root.classList.toggle("dark", isDark);

        root.classList.toggle(
            "compact-mode",
            compactMode
        );

        root.dataset.theme = isDark ? "dark" : "light";
        root.dataset.accent = accentColor;

    }, [isDark, accentColor, compactMode]);

    // Save preferences
    useEffect(() => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(preferences)
            );
        } catch (error) {
            console.warn(
                "Unable to save ProjectFlow preferences:",
                error
            );
        }
    }, [preferences]);

    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,

                accentColor,
                setAccentColor,

                compactMode,
                setCompactMode,

                isDark,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook
export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme must be used inside ThemeProvider"
        );
    }

    return context;
}

export default ThemeContext;
