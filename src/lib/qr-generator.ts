import QRCode from 'qrcode';

export interface QRCodeOptions {
  text: string;
  size: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  color: {
    dark: string;
    light: string;
  };
  logo?: {
    src: string;
    size: number;
    removeBackground: boolean;
  };
  // New quality options for print-ready output
  quality?: {
    scale: number; // Multiplier for resolution (1x, 2x, 4x, 8x)
    dpi: number; // Target DPI for printing (72, 150, 300, 600)
    format: 'png' | 'jpg'; // Export format
    compression: number; // 0.1 to 1.0 for quality
  };
}

// Quality presets for different use cases
export const QUALITY_PRESETS = {
  web: { scale: 1, dpi: 72, format: 'png' as const, compression: 0.9 },
  social: { scale: 2, dpi: 150, format: 'png' as const, compression: 0.95 },
  print: { scale: 4, dpi: 300, format: 'png' as const, compression: 1.0 },
  professional: { scale: 6, dpi: 600, format: 'png' as const, compression: 1.0 },
  ultra: { scale: 8, dpi: 1200, format: 'png' as const, compression: 1.0 }
};

export class JalaramQRGenerator {

  async generateQR(options: QRCodeOptions): Promise<string> {
    try {
      // Calculate print-ready dimensions
      const quality = options.quality || { scale: 4, dpi: 300, format: 'png', compression: 1.0 };
      const printSize = options.size * quality.scale;
      
      // Generate ultra high-resolution QR code for print quality
      const qrDataURL = await QRCode.toDataURL(options.text, {
        width: printSize,
        errorCorrectionLevel: options.errorCorrectionLevel,
        color: options.color,
        margin: 2,
        rendererOpts: {
          quality: 1.0 // Maximum quality for base generation
        }
      });

      // If no logo, return base QR
      if (!options.logo) {
        return await this.optimizeForPrint(qrDataURL, quality);
      }

      // Add logo to center with high resolution
      return await this.addLogoToQR(qrDataURL, options, printSize);
    } catch (error: unknown) {
      throw new Error(`QR Generation failed: ${(error as Error).message}`);
    }
  }

  // Optimize image for print quality
  private optimizeForPrint(dataURL: string, quality: NonNullable<QRCodeOptions['quality']>): Promise<string> {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataURL);
        return;
      }

      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Enable maximum quality rendering
        ctx.imageSmoothingEnabled = false; // Keep sharp edges for QR codes
        ctx.drawImage(img, 0, 0);
        
        // Export with specified quality and format
        const mimeType = quality.format === 'jpg' ? 'image/jpeg' : 'image/png';
        resolve(canvas.toDataURL(mimeType, quality.compression));
      };
      
      img.onerror = () => resolve(dataURL);
      img.src = dataURL;
    });
  }

  private async addLogoToQR(qrDataURL: string, options: QRCodeOptions, printSize?: number): Promise<string> {
    return new Promise((resolve, reject) => {
      // Create ultra-high-resolution canvas for print quality
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }

      // Enable maximum quality rendering for print
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const qrImage = new Image();
      qrImage.crossOrigin = 'anonymous';
      qrImage.onload = () => {
        // Use print size if provided, otherwise use high resolution
        const quality = options.quality || { scale: 4, dpi: 300, format: 'png', compression: 1.0 };
        const finalSize = printSize || (options.size * quality.scale);
        
        canvas.width = finalSize;
        canvas.height = finalSize;
        
        // Draw QR code at full print resolution without scaling
        ctx.drawImage(qrImage, 0, 0, finalSize, finalSize);
        
        // Add logo if provided
        if (options.logo) {
          const logoImage = new Image();
          logoImage.crossOrigin = 'anonymous';
          logoImage.onload = () => {
            // Scale logo proportionally to print resolution
            const scaleFactor = finalSize / options.size;
            const logoSize = options.logo!.size * scaleFactor;
            const x = (finalSize - logoSize) / 2;
            const y = (finalSize - logoSize) / 2;
            
            // Add rounded background for logo with shadow (scaled for print)
            if (options.logo!.removeBackground) {
              const padding = 8 * scaleFactor;
              const bgSize = logoSize + (padding * 2);
              const bgX = x - padding;
              const bgY = y - padding;
              
              // Create rounded rectangle background
              ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
              ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
              ctx.shadowBlur = 10 * scaleFactor;
              ctx.shadowOffsetX = 0;
              ctx.shadowOffsetY = 2 * scaleFactor;
              
              ctx.beginPath();
              ctx.roundRect(bgX, bgY, bgSize, bgSize, 8 * scaleFactor);
              ctx.fill();
              
              // Reset shadow
              ctx.shadowColor = 'transparent';
              ctx.shadowBlur = 0;
              ctx.shadowOffsetX = 0;
              ctx.shadowOffsetY = 0;
            }
            
            // Draw logo with maximum quality
            ctx.drawImage(logoImage, x, y, logoSize, logoSize);
            
            // Export with specified quality settings
            const quality = options.quality || { scale: 4, dpi: 300, format: 'png', compression: 1.0 };
            const mimeType = quality.format === 'jpg' ? 'image/jpeg' : 'image/png';
            resolve(canvas.toDataURL(mimeType, quality.compression));
          };
          
          logoImage.onerror = () => reject(new Error('Logo loading failed'));
          logoImage.src = options.logo.src;
        } else {
          const quality = options.quality || { scale: 4, dpi: 300, format: 'png', compression: 1.0 };
          const mimeType = quality.format === 'jpg' ? 'image/jpeg' : 'image/png';
          resolve(canvas.toDataURL(mimeType, quality.compression));
        }
      };
      
      qrImage.onerror = () => reject(new Error('QR image loading failed'));
      qrImage.src = qrDataURL;
    });
  }

  // Generate different QR types
  static generateWebsiteQR(url: string): string {
    // Ensure URL has protocol
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return `https://${url}`;
    }
    return url;
  }

  static generateEmailQR(email: string, subject?: string, body?: string): string {
    let emailString = `mailto:${email}`;
    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    if (params.length > 0) emailString += `?${params.join('&')}`;
    return emailString;
  }

  static generatePhoneQR(phone: string): string {
    return `tel:${phone}`;
  }

  static generateSMSQR(phone: string, message?: string): string {
    return message ? `sms:${phone}?body=${encodeURIComponent(message)}` : `sms:${phone}`;
  }

  static generateWiFiQR(ssid: string, password: string, security: 'WPA' | 'WEP' | 'nopass' = 'WPA'): string {
    return `WIFI:T:${security};S:${ssid};P:${password};;`;
  }

  // Generate Google Maps QR
  static generateMapsQR(latitude: number, longitude: number, label?: string): string {
    const baseUrl = 'https://maps.google.com/maps?q=';
    const coords = `${latitude},${longitude}`;
    const fullUrl = label ? `${baseUrl}${coords}+(${encodeURIComponent(label)})` : `${baseUrl}${coords}`;
    return fullUrl;
  }

  // Generate vCard QR
  static generateVCardQR(contact: {
    name: string;
    phone?: string;
    email?: string;
    organization?: string;
    url?: string;
  }): string {
    let vcard = 'BEGIN:VCARD\nVERSION:3.0\n';
    vcard += `FN:${contact.name}\n`;
    if (contact.phone) vcard += `TEL:${contact.phone}\n`;
    if (contact.email) vcard += `EMAIL:${contact.email}\n`;
    if (contact.organization) vcard += `ORG:${contact.organization}\n`;
    if (contact.url) vcard += `URL:${contact.url}\n`;
    vcard += 'END:VCARD';
    return vcard;
  }
}