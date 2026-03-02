import { ExternalLink, Printer, Heart } from 'lucide-react'

export function QRFooter() {
  return (
    <footer className="mt-12 border-t border-[var(--border)] dark:border-gray-700">
      {/* Jalaram Cards Promotion Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 py-6 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Printer className="w-5 h-5 text-[var(--primary)]" />
            <span className="font-semibold text-gray-900 dark:text-white">
              Need Professional Printing?
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            Get your QR codes printed on premium business cards, wedding invitations, and more!
          </p>
          <a
            href="https://jalaram-cards.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium rounded-lg transition-colors"
          >
            Visit Jalaram Cards
            <ExternalLink className="w-4 h-4" />
          </a>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            Premium Wedding Cards • Business Cards • Invitation Printing • Vadodara, Gujarat
          </p>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="py-6 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1">
          Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by{' '}
          <a 
            href="https://jalaram-cards.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-medium text-[var(--primary)] hover:underline"
          >
            Jalaram Cards
          </a>
          , Vadodara
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          © {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </footer>
  )
}