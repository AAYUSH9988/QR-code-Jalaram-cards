import { ModernQRGenerator } from '@/components/qr-generator/modern-qr-generator'
import { structuredData, qrCodeProductData, localBusinessData } from '@/lib/structured-data'

export default function Home() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(qrCodeProductData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />

      <main>
        {/* SEO Content Header */}
        <header className="sr-only">
          <h1>Professional QR Code Generator - Free Online QR Maker | Jalaram Cards</h1>
          <p>
            Create professional QR codes instantly for business cards, wedding invitations, restaurants, events, and marketing. 
            Free QR generator with logo support, multiple formats (URL, WiFi, vCard, SMS, Email, Phone, Maps), and ultra-high 
            print resolution up to 1200 DPI. Perfect for Gujarat businesses, Vadodara printing services, and worldwide use.
          </p>
          
          {/* SEO Keywords */}
          <div className="sr-only">
            <h2>QR Code Types We Support</h2>
            <ul>
              <li>URL QR Code - Website and link QR codes</li>
              <li>WiFi QR Code - Network sharing QR codes</li>
              <li>vCard QR Code - Digital business card QR codes</li>
              <li>SMS QR Code - Text message QR codes</li>
              <li>Email QR Code - Email contact QR codes</li>
              <li>Phone QR Code - Phone number QR codes</li>
              <li>Maps QR Code - Location and Google Maps QR codes</li>
              <li>Text QR Code - Plain text QR codes</li>
            </ul>
            
            <h2>Features</h2>
            <ul>
              <li>Free QR code generator with no registration required</li>
              <li>Custom logo integration with background options</li>
              <li>Professional print quality up to 1200 DPI resolution</li>
              <li>Multiple color customization options</li>
              <li>Instant download in PNG format</li>
              <li>Mobile-responsive design</li>
              <li>Perfect for business cards, wedding invitations, restaurant menus</li>
              <li>Suitable for Gujarat businesses and Vadodara printing services</li>
            </ul>
            
            <h2>Use Cases</h2>
            <ul>
              <li>Business QR codes for marketing and contact sharing</li>
              <li>Restaurant QR menus for contactless dining</li>
              <li>Wedding QR codes for invitations and websites</li>
              <li>Event QR codes for registration and information</li>
              <li>Real estate QR codes for property listings</li>
              <li>Retail QR codes for product information</li>
              <li>Healthcare QR codes for patient information</li>
              <li>Education QR codes for course materials</li>
            </ul>
          </div>
        </header>

        {/* Main QR Generator Component */}
        <ModernQRGenerator />
        
        {/* SEO Footer Content */}
        <footer className="sr-only">
          <h2>About Jalaram Cards QR Code Generator</h2>
          <p>
            Jalaram Cards offers the most advanced free QR code generator available online. Our tool is specifically designed 
            for businesses, wedding planners, restaurants, and marketing professionals who need high-quality, professional QR codes 
            with logo integration and print-ready resolution.
          </p>
          
          <h3>Why Choose Our QR Generator?</h3>
          <p>
            Unlike basic QR generators, our tool provides ultra-high resolution output perfect for professional printing, 
            custom logo integration, multiple QR code formats, and instant downloads. Whether you&apos;re a business in Gujarat, 
            a wedding planner in Vadodara, or anywhere in the world, our QR generator delivers professional results every time.
          </p>
          
          <h3>Professional Quality</h3>
          <p>
            Our QR codes are generated with professional-grade quality suitable for business cards, wedding invitations, 
            restaurant menus, marketing materials, and large format printing. With resolution options up to 1200 DPI, 
            your QR codes will look crisp and scan perfectly at any size.
          </p>
          
          <address>
            <strong>Jalaram Cards</strong><br />
            Professional Printing & Digital Solutions<br />
            Vadodara, Gujarat, India<br />
            Serving businesses worldwide with premium QR code generation services.
          </address>
        </footer>
      </main>
    </>
  )
}
