import {
  Globe,
  FileText,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  User,
  Wifi,
  Settings,
  Sparkles,
} from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { QUALITY_PRESETS } from "@/lib/qr-generator";
import { QRFormData } from "@/lib/validations";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";

const qrTypeIcons = {
  url: Globe,
  text: FileText,
  email: Mail,
  phone: Phone,
  sms: MessageCircle,
  maps: MapPin,
  vcard: User,
  wifi: Wifi,
};

interface QRContentFormProps {
  currentType: keyof typeof qrTypeIcons;
  form: UseFormReturn<QRFormData>;
  onSubmit: (data: QRFormData) => void;
  isGenerating: boolean;
}

// Shared input class for consistency
const inputClass = "w-full px-4 py-3 border border-[var(--border)] rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-colors";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2";
const selectClass = "w-full px-4 py-3 border border-[var(--border)] rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-colors";

export function QRContentForm({
  currentType,
  form,
  onSubmit,
  isGenerating,
}: QRContentFormProps) {
  const IconComponent = qrTypeIcons[currentType];

  // Watch form values
  const watchedSize = form.watch("size");
  const watchedLogoSize = form.watch("logoSize");
  const watchedQuality = form.watch("quality");
  const watchedIncludeLogo = form.watch("includeLogo");

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-[var(--border)] p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--primary)] text-white">
          <IconComponent className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Add Content
        </h2>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* URL Type */}
        {currentType === "url" && (
          <div>
            <label className={labelClass}>Website URL *</label>
            <input
              {...form.register("url")}
              placeholder="https://example.com"
              type="url"
              className={inputClass}
            />
          </div>
        )}

        {/* Text Type */}
        {currentType === "text" && (
          <div>
            <label className={labelClass}>Text Content *</label>
            <textarea
              {...form.register("content")}
              className={inputClass}
              rows={4}
              placeholder="Enter your text message here..."
            />
          </div>
        )}

        {/* Email Type */}
        {currentType === "email" && (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                {...form.register("emailAddress")}
                placeholder="contact@example.com"
                type="email"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Subject (Optional)</label>
              <input
                {...form.register("emailSubject")}
                placeholder="Inquiry about services"
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* Phone Type */}
        {currentType === "phone" && (
          <div>
            <label className={labelClass}>Phone Number *</label>
            <input
              {...form.register("content")}
              placeholder="+91 98765 43210"
              type="tel"
              className={inputClass}
            />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Include country code for best compatibility
            </p>
          </div>
        )}

        {/* SMS Type */}
        {currentType === "sms" && (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Phone Number *</label>
              <input
                {...form.register("smsPhone")}
                placeholder="+91 98765 43210"
                type="tel"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Message (Optional)</label>
              <textarea
                {...form.register("smsMessage")}
                placeholder="Hi! I'm interested in your services..."
                rows={3}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* vCard Type */}
        {currentType === "vcard" && (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                {...form.register("contactName")}
                placeholder="John Doe"
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Phone (Optional)</label>
                <input
                  {...form.register("contactPhone")}
                  placeholder="+91 98765 43210"
                  type="tel"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email (Optional)</label>
                <input
                  {...form.register("contactEmail")}
                  placeholder="email@example.com"
                  type="email"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Organization (Optional)</label>
              <input
                {...form.register("contactOrganization")}
                placeholder="Company Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Website (Optional)</label>
              <input
                {...form.register("contactWebsite")}
                placeholder="https://example.com"
                type="url"
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* WiFi Type */}
        {currentType === "wifi" && (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Network Name (SSID) *</label>
              <input
                {...form.register("wifiSSID")}
                placeholder="MyNetwork"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Password *</label>
              <input
                {...form.register("wifiPassword")}
                placeholder="Enter password"
                type="password"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Security Type</label>
              <select {...form.register("wifiSecurity")} className={selectClass}>
                <option value="WPA">WPA/WPA2 (Recommended)</option>
                <option value="WEP">WEP (Legacy)</option>
                <option value="nopass">Open Network (No Password)</option>
              </select>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Scanning this QR will automatically connect to the WiFi network.
            </p>
          </div>
        )}

        {/* Maps Type */}
        {currentType === "maps" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Latitude *</label>
                <input
                  {...form.register("latitude", { valueAsNumber: true })}
                  placeholder="22.3072"
                  type="number"
                  step="any"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Longitude *</label>
                <input
                  {...form.register("longitude", { valueAsNumber: true })}
                  placeholder="73.1812"
                  type="number"
                  step="any"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Location Name (Optional)</label>
              <input
                {...form.register("locationLabel")}
                placeholder="My Location"
                className={inputClass}
              />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Get coordinates from Google Maps by right-clicking on a location.
            </p>
          </div>
        )}

        {/* Customization Section */}
        <Collapsible defaultOpen={true} className="border-t border-[var(--border)] pt-6">
          <CollapsibleTrigger>
            <Settings className="h-5 w-5 text-gray-500" />
            <h3 className="text-base font-medium text-gray-900 dark:text-white">
              Customization
            </h3>
          </CollapsibleTrigger>

          <CollapsibleContent className="mt-4 space-y-4">
              {/* Size and Error Correction */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Size: {watchedSize || 400}px</label>
                  <input
                    type="number"
                    {...form.register("size", { valueAsNumber: true })}
                    min="100"
                    max="1000"
                    step="10"
                    placeholder="400"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Error Correction</label>
                  <select {...form.register("errorCorrection")} className={selectClass}>
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                  </select>
                </div>
              </div>

              {/* Quality Selection */}
              <div>
                <label className={labelClass}>Print Quality</label>
                <select {...form.register("quality")} className={selectClass}>
                  <option value="web">Web Quality (72 DPI)</option>
                  <option value="social">Social Media (150 DPI)</option>
                  <option value="print">Print Quality (300 DPI)</option>
                  <option value="professional">Professional (600 DPI)</option>
                  <option value="ultra">Ultra HD (1200 DPI)</option>
                </select>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex gap-4">
                  <span>
                    Current: {QUALITY_PRESETS[watchedQuality as keyof typeof QUALITY_PRESETS]?.dpi || 300} DPI
                  </span>
                  <span>
                    Scale: {QUALITY_PRESETS[watchedQuality as keyof typeof QUALITY_PRESETS]?.scale || 4}x
                  </span>
                </div>
              </div>

              {/* Logo Options */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-gray-500" />
                    <span className="font-medium text-gray-900 dark:text-white">
                      Add Logo
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      {...form.register("includeLogo")}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 dark:bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--primary)]/20 rounded-full peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--primary)]"></div>
                  </label>
                </div>

                {watchedIncludeLogo && (
                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                        Logo Size: {watchedLogoSize || 80}px
                      </label>
                      <input
                        type="range"
                        {...form.register("logoSize", { valueAsNumber: true })}
                        min="20"
                        max="100"
                        step="5"
                        defaultValue="80"
                        className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        {...form.register("logoBackground")}
                        className="h-4 w-4 text-[var(--primary)] border-gray-300 dark:border-gray-600 rounded focus:ring-[var(--primary)]"
                      />
                      <label className="text-sm text-gray-600 dark:text-gray-400">
                        Add background behind logo
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </CollapsibleContent>
        </Collapsible>

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isGenerating}
          className="w-full py-3 px-6 bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:bg-gray-400 text-white font-medium rounded-xl transition-colors disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              Generating...
            </div>
          ) : (
            "Generate QR Code"
          )}
        </button>
      </form>
    </div>
  );
}