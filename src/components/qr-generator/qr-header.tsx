'use client'

import { QrCode } from 'lucide-react'
import { ThemeToggle } from '../ui/theme-toggle'

export function QRHeader() {
  return (
    <header className="flex items-center justify-between py-4">
      {/* Logo and Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--primary)] text-white">
          <QrCode className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-[var(--foreground)]">
            QR Generator
          </h1>
          <p className="text-sm text-[var(--text-muted)] hidden sm:block">
            by Jalaram Cards
          </p>
        </div>
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />
    </header>
  )
}