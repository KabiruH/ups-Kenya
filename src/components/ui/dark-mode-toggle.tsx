'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/providers/dark-mode-provider'

export function DarkModeToggle() {
  try {
    const { theme, toggleTheme } = useTheme()

    return (
      <button
        onClick={toggleTheme}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
        aria-label="Toggle dark mode"
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      </button>
    )
  } catch (error) {
    // Fallback when ThemeProvider is not available
    return (
      <button
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white transition-all duration-300 hover:scale-110"
        aria-label="Toggle dark mode"
        disabled
      >
        <Sun className="h-4 w-4" />
      </button>
    )
  }
}