'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { JalaramQRGenerator, QUALITY_PRESETS } from '@/lib/qr-generator'
import { qrFormSchema, QRFormData } from '@/lib/validations'

// Import all component parts
import { QRHeader } from './qr-header'
import { QRTypeSelector } from './qr-type-selector'
import { QRContentForm } from './qr-content-form'
import { QRPreviewDownload } from './qr-preview-download'
import { QRFooter } from './qr-footer'

export function ModernQRGenerator() {
  const [generatedQR, setGeneratedQR] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const form = useForm<QRFormData>({
    resolver: zodResolver(qrFormSchema),
    defaultValues: {
      type: 'url',
      content: '',
      size: 400,
      errorCorrection: 'M',
      foregroundColor: '#1a1a1a',
      backgroundColor: '#ffffff',
      includeLogo: false,
      logoSize: 80,
      logoBackground: true,
      quality: 'print',
    },
  })

  const currentType = form.watch('type')

  const handleTypeSelect = (type: QRFormData['type']) => {
    form.setValue('type', type)
  }

  const generateQR = async (data: QRFormData) => {
    setIsGenerating(true)
    try {
      const generator = new JalaramQRGenerator()
      
      let content = ''
      
      // Process different QR types
      switch (data.type) {
        case 'url':
          content = data.url || data.content || ''
          content = JalaramQRGenerator.generateWebsiteQR(content)
          break
        case 'email':
          content = JalaramQRGenerator.generateEmailQR(
            data.emailAddress || data.content || '',
            data.emailSubject,
            data.emailBody
          )
          break
        case 'phone':
          content = JalaramQRGenerator.generatePhoneQR(data.content || '')
          break
        case 'sms':
          content = JalaramQRGenerator.generateSMSQR(
            data.smsPhone || data.content || '',
            data.smsMessage
          )
          break
        case 'maps':
          if (data.latitude && data.longitude) {
            content = JalaramQRGenerator.generateMapsQR(
              data.latitude,
              data.longitude,
              data.locationLabel
            )
          } else {
            throw new Error('Latitude and longitude are required for maps QR')
          }
          break
        case 'vcard':
          content = JalaramQRGenerator.generateVCardQR({
            name: data.contactName || '',
            phone: data.contactPhone,
            email: data.contactEmail,
            organization: data.contactOrganization,
            url: data.contactWebsite,
          })
          break
        case 'wifi':
          content = JalaramQRGenerator.generateWiFiQR(
            data.wifiSSID || '',
            data.wifiPassword || '',
            data.wifiSecurity || 'WPA'
          )
          break
        default:
          content = data.content || ''
      }

      // Get quality settings for print-ready output
      const selectedQuality = data.quality
      const qualitySettings = QUALITY_PRESETS[selectedQuality]

      const qrDataURL = await generator.generateQR({
        text: content,
        size: data.size || 400,
        errorCorrectionLevel: data.errorCorrection || 'M',
        color: {
          dark: data.foregroundColor || '#1a1a1a',
          light: data.backgroundColor || '#ffffff',
        },
        logo: data.includeLogo ? {
          src: '/logo/Jalaram_cards_Logo.png',
          size: data.logoSize || 80,
          removeBackground: data.logoBackground || true,
        } : undefined,
        quality: qualitySettings,
      })

      setGeneratedQR(qrDataURL)
    } catch (error) {
      console.error('QR Generation Error:', error)
      alert(`Error generating QR code: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQR = () => {
    if (!generatedQR) return
    
    // Get current quality settings for filename
    const selectedQuality = form.watch('quality') || 'print'
    const qualitySettings = QUALITY_PRESETS[selectedQuality as keyof typeof QUALITY_PRESETS]
    const timestamp = Date.now()
    
    const link = document.createElement('a')
    link.download = `jalaram-qr-${selectedQuality}-${qualitySettings.dpi}dpi-${timestamp}.png`
    link.href = generatedQR
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Show quality confirmation
    const qualityInfo = `QR Code Downloaded!\n
Quality: ${selectedQuality.toUpperCase()}
DPI: ${qualitySettings.dpi}
Resolution: ${qualitySettings.scale}x
Perfect for: ${selectedQuality === 'print' ? 'Wedding drafts & professional printing' : selectedQuality === 'professional' ? 'High-end printing' : selectedQuality === 'ultra' ? 'Maximum quality printing' : 'Digital use'}`
    alert(qualityInfo)
  }

  const copyToClipboard = async () => {
    if (!generatedQR) return
    
    try {
      const response = await fetch(generatedQR)
      const blob = await response.blob()
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ])
      alert('QR Code copied to clipboard!')
    } catch (error) {
      console.error('Failed to copy:', error)
      alert('Failed to copy QR code')
    }
  }

  const createAnother = () => {
    setGeneratedQR(null)
    form.reset()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[var(--background)]">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <QRHeader />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-3 space-y-6">
            {/* QR Type Selection */}
            <QRTypeSelector
              currentType={currentType}
              onTypeSelect={handleTypeSelect}
            />

            {/* Content Input & Customization */}
            <QRContentForm
              currentType={currentType}
              form={form}
              onSubmit={generateQR}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right Column: Preview (sticky on desktop) */}
          <div className="lg:col-span-2 lg:sticky lg:top-6 lg:self-start">
            <QRPreviewDownload
              generatedQR={generatedQR}
              onDownload={downloadQR}
              onCopy={copyToClipboard}
              onCreateAnother={createAnother}
              currentQuality={form.watch('quality') || 'print'}
              qrSize={form.watch('size') || 400}
            />
          </div>
        </div>

        <QRFooter />
      </div>
    </div>
  )
}