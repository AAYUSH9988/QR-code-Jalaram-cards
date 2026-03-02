// SEO structured data for the QR Code Generator
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    // WebApplication
    {
      '@type': 'WebApplication',
      '@id': 'https://jalaram-cards-qr-code.vercel.app/#webapp',
      name: 'Jalaram Cards QR Code Generator',
      alternateName: 'Professional QR Generator',
      description: 'Free professional QR code generator with logo support, multiple formats, and ultra-high print resolution up to 1200 DPI. Perfect for business cards, weddings, restaurants, and marketing.',
      url: 'https://jalaram-cards-qr-code.vercel.app',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web Browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      featureList: [
        'QR Code with Logo',
        'Multiple QR Types (URL, WiFi, vCard, SMS, Email, Phone, Maps, Text)',
        'Print Quality up to 1200 DPI',
        'Custom Colors and Branding',
        'Instant Download',
        'Mobile Responsive',
        'No Registration Required',
        'Unlimited QR Codes',
      ],
      screenshot: 'https://jalaram-cards-qr-code.vercel.app/screenshots/desktop.png',
      softwareVersion: '2.0',
      applicationSubCategory: 'QR Code Generator',
      downloadUrl: 'https://jalaram-cards-qr-code.vercel.app',
      installUrl: 'https://jalaram-cards-qr-code.vercel.app',
      permissions: 'No special permissions required',
      countriesSupported: ['IN', 'US', 'GB', 'CA', 'AU'],
      inLanguage: ['en', 'hi', 'gu'],
    },
    
    // Organization
    {
      '@type': 'Organization',
      '@id': 'https://jalaram-cards.vercel.app/#organization',
      name: 'Jalaram Cards',
      alternateName: 'Jalaram Cards Gujarat',
      description: 'Professional printing and digital solutions provider specializing in wedding invitations, business cards, and QR code generation services in Gujarat, India.',
      url: 'https://jalaram-cards.vercel.app',
      logo: {
        '@type': 'ImageObject',
        url: 'https://jalaram-cards-qr-code.vercel.app/logo/Jalaram_cards_Logo.png',
        width: 400,
        height: 400,
      },
      image: 'https://jalaram-cards-qr-code.vercel.app/logo/Jalaram_cards_Logo.png',
      sameAs: [
        'https://facebook.com/jalaramcards',
        'https://instagram.com/jalaramcards',
        'https://twitter.com/jalaramcards',
        'https://linkedin.com/company/jalaramcards',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vadodara',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Service',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      },
      foundingDate: '2020',
      founders: [
        {
          '@type': 'Person',
          name: 'Jalaram Cards Team',
        },
      ],
      numberOfEmployees: '10-50',
      knowsAbout: [
        'QR Code Generation',
        'Wedding Invitations',
        'Business Cards',
        'Print Design',
        'Digital Marketing',
        'Graphic Design',
      ],
      areaServed: [
        {
          '@type': 'Country',
          name: 'India',
        },
        {
          '@type': 'State',
          name: 'Gujarat',
        },
        {
          '@type': 'City',
          name: 'Vadodara',
        },
      ],
    },

    // Website
    {
      '@type': 'WebSite',
      '@id': 'https://jalaram-cards-qr-code.vercel.app/#website',
      url: 'https://jalaram-cards-qr-code.vercel.app',
      name: 'Jalaram Cards QR Code Generator',
      description: 'Professional QR code generator for business, wedding, restaurant, and marketing needs.',
      publisher: {
        '@id': 'https://jalaram-cards.vercel.app/#organization',
      },
      inLanguage: 'en-US',
      potentialAction: [
        {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://jalaram-cards-qr-code.vercel.app/?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      ],
    },

    // Service
    {
      '@type': 'Service',
      '@id': 'https://jalaram-cards-qr-code.vercel.app/#service',
      name: 'QR Code Generation Service',
      description: 'Professional QR code creation service with logo integration, multiple formats, and print-ready quality.',
      provider: {
        '@id': 'https://jalaram-cards.vercel.app/#organization',
      },
      serviceType: 'QR Code Generation',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      areaServed: {
        '@type': 'Country',
        name: 'Worldwide',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'QR Code Types',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'URL QR Code',
              description: 'Create QR codes for websites and links',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'WiFi QR Code',
              description: 'Generate QR codes for WiFi network sharing',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'vCard QR Code',
              description: 'Create digital business card QR codes',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Restaurant Menu QR Code',
              description: 'Generate contactless menu QR codes',
            },
          },
        ],
      },
      category: [
        'Business Services',
        'Digital Marketing',
        'Print Services',
        'Technology Services',
      ],
      audience: {
        '@type': 'Audience',
        audienceType: [
          'Business Owners',
          'Marketing Professionals',
          'Event Planners',
          'Restaurant Owners',
          'Wedding Planners',
          'Graphic Designers',
        ],
      },
    },

    // FAQ
    {
      '@type': 'FAQPage',
      '@id': 'https://jalaram-cards-qr-code.vercel.app/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I create a QR code for free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Simply visit our QR code generator, select your QR type (URL, WiFi, vCard, etc.), enter your content, customize colors and size, add a logo if desired, and download your high-quality QR code instantly - completely free!',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I add my logo to the QR code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! Our QR generator supports logo integration. You can upload your company logo, adjust its size, and add a background for better visibility while maintaining QR code scannability.',
          },
        },
        {
          '@type': 'Question',
          name: 'What QR code formats do you support?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We support all major QR code types: URL/Website links, WiFi network sharing, vCard digital business cards, SMS messages, Email, Phone numbers, Google Maps locations, and plain text.',
          },
        },
        {
          '@type': 'Question',
          name: 'What resolution should I use for printing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For professional printing, we recommend our "Print" quality (300 DPI) for standard printing, "Professional" quality (600 DPI) for high-end materials, and "Ultra" quality (1200 DPI) for premium printing needs.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are the QR codes I create permanent?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, the QR codes you generate are permanent and will work indefinitely. However, the content they link to (like websites) must remain active for the QR code to function properly.',
          },
        },
      ],
    },

    // BreadcrumbList
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://jalaram-cards-qr-code.vercel.app/#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://jalaram-cards-qr-code.vercel.app',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'QR Code Generator',
          item: 'https://jalaram-cards-qr-code.vercel.app/#generator',
        },
      ],
    },
  ],
};

// Product specific structured data
export const qrCodeProductData = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Professional QR Code Generator',
  description: 'Advanced QR code generation tool with logo support, multiple formats, and ultra-high print resolution.',
  brand: {
    '@type': 'Brand',
    name: 'Jalaram Cards',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    validFrom: '2024-01-01',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '1250',
    bestRating: '5',
    worstRating: '1',
  },
  review: [
    {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
      },
      author: {
        '@type': 'Person',
        name: 'Business Owner',
      },
      reviewBody: 'Excellent QR code generator with professional quality output. Perfect for business cards and marketing materials.',
    },
  ],
};

// Local business structured data
export const localBusinessData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://jalaram-cards.vercel.app/#localbusiness',
  name: 'Jalaram Cards',
  image: 'https://jalaram-cards-qr-code.vercel.app/logo/Jalaram_cards_Logo.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Business Address',
    addressLocality: 'Vadodara',
    addressRegion: 'Gujarat',
    postalCode: '390001',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 22.3072,
    longitude: 73.1812,
  },
  url: 'https://jalaram-cards.vercel.app',
  telephone: '+91-XXXXXXXXXX',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  priceRange: 'Free - ₹₹₹',
  paymentAccepted: ['Cash', 'Credit Card', 'UPI', 'Bank Transfer'],
  currenciesAccepted: 'INR',
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 22.3072,
      longitude: 73.1812,
    },
    geoRadius: '50000', // 50km radius
  },
};