export interface QRCodeData {
  id: string;
  type: QRCodeType;
  content: string;
  options: QRCodeOptions;
  createdAt: Date;
  downloadCount: number;
}

export type QRCodeType = 
  | 'url' 
  | 'text' 
  | 'email' 
  | 'phone' 
  | 'sms' 
  | 'maps' 
  | 'vcard' 
  | 'wifi';

export interface QRCodeOptions {
  size: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  colors: {
    foreground: string;
    background: string;
  };
  logo?: {
    enabled: boolean;
    size: number;
    background: boolean;
    custom?: string; // base64 image
  };
  format: 'png' | 'jpg' | 'svg' | 'pdf';
}

export interface DownloadOptions {
  filename: string;
  format: 'png' | 'jpg' | 'svg' | 'pdf';
  quality: number;
  size: number;
}