'use client'

import { 
  Globe, 
  FileText, 
  Mail, 
  Phone, 
  MessageCircle, 
  MapPin, 
  User, 
  Wifi,
  Settings
} from 'lucide-react'

const qrTypeIcons = {
  url: Globe,
  text: FileText,
  email: Mail,
  phone: Phone,
  sms: MessageCircle,
  maps: MapPin,
  vcard: User,
  wifi: Wifi,
}

const qrTypeLabels = {
  url: 'Website',
  text: 'Text',
  email: 'Email',
  phone: 'Phone',
  sms: 'SMS',
  maps: 'Maps',
  vcard: 'Contact',
  wifi: 'WiFi',
}

interface QRTypeSelectorProps {
  currentType: keyof typeof qrTypeIcons
  onTypeSelect: (type: keyof typeof qrTypeIcons) => void
}

export function QRTypeSelector({ currentType, onTypeSelect }: QRTypeSelectorProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-[var(--border)] p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--primary)] text-white">
          <Settings className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Choose Type</h2>
      </div>
      
      {/* Mobile: 2 cols, Tablet: 4 cols, Desktop: 4 cols */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(qrTypeIcons).map(([type, Icon]) => {
          const isSelected = currentType === type
          return (
            <button
              key={type}
              type="button"
              onClick={() => onTypeSelect(type as keyof typeof qrTypeIcons)}
              className={`
                flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-colors min-h-[80px]
                ${isSelected 
                  ? 'border-[var(--primary)] bg-[var(--primary-light)] text-[var(--primary)]'
                  : 'border-[var(--border)] bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:border-[var(--border-hover)] hover:bg-gray-50 dark:hover:bg-gray-600'
                }
              `}
            >
              <Icon className={`h-6 w-6 shrink-0 ${isSelected ? 'text-[var(--primary)]' : ''}`} />
              <span className={`text-sm font-medium whitespace-nowrap ${isSelected ? 'text-[var(--primary)]' : 'text-gray-700 dark:text-gray-200'}`}>
                {qrTypeLabels[type as keyof typeof qrTypeLabels]}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}