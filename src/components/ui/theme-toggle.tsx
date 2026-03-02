'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun, Monitor } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
    )
  }

  return (
    <div className="flex items-center p-1 bg-gray-200 dark:bg-gray-700 rounded-2xl transition-colors">
      <button
        onClick={() => setTheme('light')}
        className={`p-2 rounded-xl transition-all duration-200 ${
          theme === 'light'
            ? 'bg-white dark:bg-gray-800 text-amber-500 shadow-md'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
        }`}
        title="Light mode"
      >
        <Sun className="h-5 w-5" />
      </button>
      
      <button
        onClick={() => setTheme('system')}
        className={`p-2 rounded-xl transition-all duration-200 ${
          theme === 'system'
            ? 'bg-white dark:bg-gray-800 text-blue-500 shadow-md'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
        }`}
        title="System mode"
      >
        <Monitor className="h-5 w-5" />
      </button>
      
      <button
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-xl transition-all duration-200 ${
          theme === 'dark'
            ? 'bg-white dark:bg-gray-800 text-purple-500 shadow-md'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
        }`}
        title="Dark mode"
      >
        <Moon className="h-5 w-5" />
      </button>
    </div>
  )
}