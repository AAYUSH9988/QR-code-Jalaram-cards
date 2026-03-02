import { z } from 'zod';

// Base schema with all fields required/defaulted for form handling
export const qrFormSchema = z.object({
  type: z.enum(['url', 'text', 'email', 'phone', 'sms', 'maps', 'vcard', 'wifi']),
  content: z.string(),
  
  // URL specific validation
  url: z.string().optional(),
  
  // Maps specific
  latitude: z.number().optional(),
  longitude: z.number().optional(),  
  locationLabel: z.string().optional(),
  
  // Contact specific
  contactName: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().optional(),
  contactOrganization: z.string().optional(),
  contactWebsite: z.string().optional(),
  
  // Email specific
  emailAddress: z.string().optional(),
  emailSubject: z.string().optional(),
  emailBody: z.string().optional(),
  
  // SMS specific
  smsPhone: z.string().optional(),
  smsMessage: z.string().optional(),
  
  // WiFi specific
  wifiSSID: z.string().optional(),
  wifiPassword: z.string().optional(),
  wifiSecurity: z.enum(['WPA', 'WEP', 'nopass']).optional(),
  
  // Customization options - all required for form
  size: z.number().min(100).max(1000),
  errorCorrection: z.enum(['L', 'M', 'Q', 'H']),
  foregroundColor: z.string(),
  backgroundColor: z.string(),
  
  // Logo options - all required for form
  includeLogo: z.boolean(),
  logoSize: z.number().min(20).max(100),
  logoBackground: z.boolean(),
  
  // Quality options for print-ready output - required for form
  quality: z.enum(['web', 'social', 'print', 'professional', 'ultra']),
});

export type QRFormData = z.infer<typeof qrFormSchema>;