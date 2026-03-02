'use client'

import { Download, Copy, QrCode, RotateCcw } from 'lucide-react'
import Image from 'next/image'
import { QUALITY_PRESETS } from '@/lib/qr-generator'

interface QRPreviewDownloadProps {
  generatedQR: string | null
  onDownload: () => void
  onCopy: () => void
  onCreateAnother: () => void
  currentQuality: keyof typeof QUALITY_PRESETS
  qrSize: number
}

export function QRPreviewDownload({ 
  generatedQR, 
  onDownload, 
  onCopy, 
  onCreateAnother, 
  currentQuality,
  qrSize 
}: QRPreviewDownloadProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-[var(--border)] p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--success)] text-white">
          <QrCode className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Preview
        </h2>
      </div>
      
      <div className="flex flex-col items-center">
        {generatedQR ? (
          <>
            {/* QR Code Display */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-4 border border-gray-100 dark:border-gray-600">
              <Image 
                src={generatedQR} 
                alt="Generated QR Code" 
                width={Math.min(qrSize || 400, 280)}
                height={Math.min(qrSize || 400, 280)}
                className="rounded-lg"
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '280px',
                  width: 'auto',
                  height: 'auto'
                }}
              />
            </div>
            
            {/* Quality Info */}
            <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {QUALITY_PRESETS[currentQuality]?.dpi} DPI • {currentQuality.charAt(0).toUpperCase() + currentQuality.slice(1)} Quality
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-3 w-full mt-6">
              <button 
                onClick={onDownload}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[var(--success)] hover:bg-emerald-600 text-white font-medium rounded-xl transition-colors"
              >
                <Download className="h-5 w-5" />
                Download
              </button>
              
              <button 
                onClick={onCopy}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium rounded-xl transition-colors"
              >
                <Copy className="h-5 w-5" />
                Copy
              </button>
            </div>
            
            {/* Create Another */}
            <button 
              onClick={onCreateAnother}
              className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm font-medium py-2 mt-4 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Create Another
            </button>
          </>
        ) : (
          /* Empty State */
          <div className="w-full aspect-square max-w-[280px] border-2 border-dashed border-gray-200 dark:border-gray-600 rounded-xl flex items-center justify-center">
            <div className="text-center p-6">
              <QrCode className="h-12 w-12 text-gray-300 dark:text-gray-500 mx-auto mb-3" />
              <p className="text-sm text-gray-400 dark:text-gray-500">
                QR code will appear here
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
