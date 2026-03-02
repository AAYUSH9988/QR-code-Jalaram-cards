import { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import './globals.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jalaram-cards-qr-code.vercel.app'),
  title: "Free QR Code Generator - Professional Print Quality | Jalaram Cards",
  description: "Create professional QR codes instantly for business cards, wedding invitations, restaurants, events, and marketing. Free QR generator with logo support, multiple formats (URL, WiFi, vCard, SMS), and ultra-high print resolution up to 1200 DPI. Perfect for Gujarat businesses, Vadodara printing services.",
  keywords: [
    // Core QR Code Terms
    "QR code generator", "free QR code", "QR code maker", "generate QR code", "create QR code", "QR code creator",
    "custom QR code", "QR code builder", "online QR generator", "professional QR code",
    
    // Business & Marketing
    "business QR code", "marketing QR code", "restaurant QR code", "menu QR code", "digital business card",
    "contact QR code", "vCard QR code", "social media QR code", "website QR code", "link QR code",
    
    // Wedding & Events
    "wedding QR code", "invitation QR code", "event QR code", "RSVP QR code", "wedding website QR",
    "digital invitation", "wedding card QR", "event management QR", "guest list QR",
    
    // Technical Features
    "WiFi QR code", "SMS QR code", "email QR code", "phone QR code", "maps QR code", "location QR code",
    "Google Maps QR", "WhatsApp QR code", "Instagram QR code", "Facebook QR code",
    
    // Print Quality
    "print quality QR code", "high resolution QR", "300 DPI QR code", "600 DPI QR code", "1200 DPI QR",
    "printable QR code", "vector QR code", "scalable QR code", "professional printing QR",
    
    // Logo & Customization
    "QR code with logo", "custom logo QR", "branded QR code", "colorful QR code", "design QR code",
    "personalized QR code", "company logo QR", "brand QR code", "custom colors QR",
    
    // Local SEO - Gujarat/India
    "QR code generator Gujarat", "Vadodara QR code", "India QR generator", "Gujarat business QR",
    "Vadodara printing QR", "Indian QR code service", "Gujarat digital solutions",
    
    // Industry Specific
    "restaurant QR menu", "hotel QR code", "retail QR code", "healthcare QR", "education QR code",
    "real estate QR", "automotive QR code", "tourism QR code", "hospitality QR",
    
    // Mobile & Technology
    "mobile QR scanner", "smartphone QR", "iPhone QR code", "Android QR code", "QR code reader",
    "scan QR code", "QR code app", "mobile marketing QR", "contactless QR",
    
    // Use Cases
    "payment QR code", "feedback QR code", "survey QR code", "download QR code", "app store QR",
    "coupon QR code", "discount QR code", "loyalty QR code", "review QR code", "rating QR code"
  ].join(", "),
  authors: [{ name: "Jalaram Cards", url: "https://jalaram-cards.vercel.app" }],
  creator: "Jalaram Cards",
  publisher: "Jalaram Cards",
  category: "Technology",
  classification: "QR Code Generator",
  
  // Open Graph
  openGraph: {
    title: "Free Professional QR Code Generator - Print Quality | Jalaram Cards",
    description: "Create high-quality QR codes for business, weddings, restaurants & marketing. Free tool with logo support, multiple formats, and ultra-high print resolution up to 1200 DPI.",
    type: "website",
    siteName: "Jalaram Cards QR Generator",
    locale: "en_US",
    alternateLocale: ["hi_IN", "gu_IN"],
    url: "https://jalaram-cards-qr-code.vercel.app",
    images: [
      {
        url: "/og-image.png",
        width: 310,
        height: 310,
        alt: "Jalaram Cards Professional QR Code Generator - Free Online Tool",
        type: "image/png",
      },
      {
        url: "/logo/Jalaram_cards_Logo.png",
        width: 310,
        height: 310,
        alt: "Jalaram Cards Logo",
        type: "image/png",
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Free Professional QR Code Generator | Jalaram Cards",
    description: "Create high-quality QR codes for business, weddings & marketing. Free tool with logo support and print-ready quality.",
    images: ["/og-image.png"],
    creator: "@JalaramCards",
    site: "@JalaramCards",
  },
  
  // Additional SEO
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  // Verification
  verification: {
    google: "XQduMnjAZI_36H6VjAIBcfek7-ZOi7P1T6aQ0L1xt1s",
  },
  
  // App specific
  applicationName: "Jalaram QR Generator",
  appleWebApp: {
    capable: true,
    title: "QR Generator",
    statusBarStyle: "default",
  },
  
  // Additional metadata
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "format-detection": "telephone=no",
    "theme-color": "#ffffff",
    "color-scheme": "light dark",
    "supported-color-schemes": "light dark",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apple Touch Icons - Essential for iOS devices */}
        <link rel="apple-touch-icon" sizes="57x57" href="/favicon-57x57.png" />
        <link rel="apple-touch-icon" sizes="60x60" href="/favicon-60x60.png" />
        <link rel="apple-touch-icon" sizes="72x72" href="/favicon-72x72.png" />
        <link rel="apple-touch-icon" sizes="76x76" href="/favicon-76x76.png" />
        <link rel="apple-touch-icon" sizes="114x114" href="/favicon-114x114.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/favicon-120x120.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/favicon-144x144.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/favicon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon-180x180.png" />
        
        {/* Favicon - Modern browsers */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
        <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico" />
        
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* Microsoft Tiles */}
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="msapplication-TileImage" content="/favicon-144x144.png" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* Theme Colors */}
        <meta name="theme-color" content="#2563eb" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1a1a1a" />
        
        {/* Additional Meta Tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="QR Generator" />
        
        {/* Google Site Verification */}
        <meta name="google-site-verification" content="XQduMnjAZI_36H6VjAIBcfek7-ZOi7P1T6aQ0L1xt1s" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
