import { useEffect, useState } from 'react'
import styles from './css/Navbar.module.css'

function Navbar() {
    const [theme, setTheme] = useState(() => {
        try {
            const saved = localStorage.getItem('theme')
            if (saved === 'light' || saved === 'dark') return saved
        } catch {
            // localStorage unavailable
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    })

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        try {
            localStorage.setItem('theme', theme)
        } catch {
            // ignore
        }
    }, [theme])

    const isDark = theme === 'dark'

    return(
        <nav className={styles.header}>
            <a href="/Webbutveckling/"><img className={styles.logo} src="favicon.svg" alt="Webbutveckling Logo" /></a>
            
            
            <div className={styles.searchBar}>
                <input className={styles.searchField} type="text" placeholder="Search anything..."/>
                <span className={styles.searchShortcut}>Ctrl + K</span>
            </div>
            <button
                type="button"
                className={styles.themeToggle}
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
                {isDark ? (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="4" fill="currentColor" />
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                    </svg>
                )}
            </button>
        </nav>
    );
}
export default Navbar