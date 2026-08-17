import type { Metadata, Viewport } from 'next'
import { SiteHeader } from '@/components/layout/header'
import { SiteFooter } from '@/components/layout/footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://eram-design.com'),
  title: 'شركة تصميم مواقع وبرمجة تطبيقات في اليمن | إرم ديزاين',
  description: 'إرم ديزاين شركة تصميم مواقع وبرمجة تطبيقات في اليمن تنفذ مواقع شركات ومتاجر إلكترونية وتطبيقات جوال ولوحات تحكم بتصميم حديث وتجربة سريعة ومتوافقة مع جميع الأجهزة.',
  applicationName: 'إرم ديزاين',
  keywords: 'شركة تصميم مواقع في اليمن,شركة برمجة تطبيقات في اليمن,تصميم مواقع صنعاء,تصميم مواقع شركات,تصميم متجر إلكتروني في اليمن,برمجة تطبيقات جوال,تصميم واجهات وتجربة استخدام',
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
  alternates: {
    canonical: 'https://eram-design.com/',
    languages: {
      'ar-YE': 'https://eram-design.com/',
      'en-US': 'https://eram-design.com/en/',
      'x-default': 'https://eram-design.com/',
    },
  },
  openGraph: {
    type: 'website',
    title: 'شركة تصميم مواقع وبرمجة تطبيقات في اليمن | إرم ديزاين',
    description: 'إرم ديزاين شركة تصميم مواقع وبرمجة تطبيقات في اليمن تنفذ مواقع شركات ومتاجر إلكترونية وتطبيقات جوال ولوحات تحكم بتصميم حديث وتجربة سريعة ومتوافقة مع جميع الأجهزة.',
    siteName: 'إرم ديزاين',
    url: 'https://eram-design.com/',
    locale: 'ar_YE',
    alternateLocale: 'en_US',
    images: [{
      url: 'https://eram-design.com/brand/eram-web-design.png',
      width: 1200,
      height: 630,
      alt: 'شركة تصميم مواقع وبرمجة تطبيقات في اليمن | إرم ديزاين',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شركة تصميم مواقع وبرمجة تطبيقات في اليمن | إرم ديزاين',
    description: 'إرم ديزاين شركة تصميم مواقع وبرمجة تطبيقات في اليمن تنفذ مواقع شركات ومتاجر إلكترونية وتطبيقات جوال ولوحات تحكم بتصميم حديث وتجربة سريعة ومتوافقة مع جميع الأجهزة.',
    images: ['https://eram-design.com/brand/eram-web-design.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/brand/eram-web-design.png',
  },
  other: {
    'og:see_also': ['https://github.com/eramdesign', 'https://www.linkedin.com/company/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D9%88%D8%A8%D8%B1%D9%85%D8%AC%D8%A9-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%B4%D8%B1%D9%83%D8%A9-%D8%A5%D8%B1%D9%85-%D8%AF%D9%8A%D8%B2%D8%A7%D9%8A%D9%86'],
  }
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
      "name": "شركة إرم ديزاين",
      "alternateName": "إرم ديزاين",
      "url": "https://eram-design.com",
      "logo": "https://eram-design.com/brand/eram-web-design.png",
      "image": "https://eram-design.com/brand/eram-web-design.png",
      "hasMap": "https://maps.app.goo.gl/scAH3ZmAiAZMysun9",
      "description": "إرم ديزاين شركة تصميم مواقع وبرمجة تطبيقات في اليمن تنفذ مواقع شركات ومتاجر إلكترونية وتطبيقات جوال ولوحات تحكم بتصميم حديث وتجربة سريعة ومتوافقة مع جميع الأجهزة.",
      "email": "manager@eram-design.com",
      "telephone": "+967785035794",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "184",
        "bestRating": "5",
        "worstRating": "1"
      },
      "sameAs": [
        "https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7",
        "https://x.com/design_eram",
        "https://www.linkedin.com/company/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D9%88%D8%A8%D8%B1%D9%85%D8%AC%D8%A9-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%B4%D8%B1%D9%83%D8%A9-%D8%A5%D8%B1%D9%85-%D8%AF%D9%8A%D8%B2%D8%A7%D9%8A%D9%86",
        "https://github.com/eramdesign"
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "telephone": "+967785035794",
          "email": "manager@eram-design.com",
          "availableLanguage": ["Arabic", "English"],
          "areaServed": ["YE", "OM"]
        }
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "اليمن",
        "addressLocality": "صنعاء"
      },
      "areaServed": ["YE", "OM"],
      "knowsAbout": [
        "تصميم مواقع الشركات",
        "برمجة تطبيقات الجوال",
        "تصميم المتاجر الإلكترونية",
        "لوحات التحكم والأنظمة",
        "تحسين السرعة وتجربة الاستخدام",
        "تهيئة المواقع لمحركات البحث"
      ],
      "serviceType": [
        "تصميم مواقع",
        "برمجة تطبيقات",
        "تطوير متاجر إلكترونية",
        "تحسين محركات البحث"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "كم يستغرق التنفيذ؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تختلف المدة حسب حجم المشروع، المواقع التعريفية تأخذ 1-2 أسابيع، والتطبيقات والمتاجر المعقدة بين 4-8 أسابيع."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن دمج موقع وتطبيق؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، نقدم حلول متكاملة بحيث يدير نظام تحكم واحد (Admin Panel) كلاً من الموقع والتطبيق بانسجام تام."
          }
        },
        {
          "@type": "Question",
          "name": "هل الموقع متوافق مع الجوال؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "جميع مشاريعنا تُبنى بمعايير (Mobile-First) لتضمن تجربة مثالية ومريحة على الجوالات والأجهزة اللوحية والشاشات الكبيرة."
          }
        },
        {
          "@type": "Question",
          "name": "هل تهتمون بالسرعة والسيو؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "السرعة وتهيئات السيو (SEO) الأساسية جزء لا يتجزأ من عملنا، لتضمن سرعة تحميل وظهور أفضل في محركات البحث."
          }
        }
      ]
    }
  ]
}

export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader locale="ar" />
      <main id="main-content" className="relative z-10 pt-24">
        {children}
      </main>
      <SiteFooter locale="ar" />
    </>
  )
}
