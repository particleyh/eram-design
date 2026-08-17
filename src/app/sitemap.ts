import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const baseUrl = 'https://eram-design.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-05-24')
  const articleUrls = [
    ['/articles/افضل-5-شركات-تصميم-مواقع-وبرمجة-تطبيقات-في-اليمن/', '2026-04-22'],
    ['/articles/لماذا-إرم-ديزاين-أفضل-شركة-تصميم-مواقع/', '2026-05-01'],
    ['/articles/كيف-تبدأ-مشروعك-التقني/', '2026-05-10'],
    ['/articles/مراجعة-موقع-شات-دردشة/', '2026-05-18'],
    ['/articles/مراجعة-تطبيق-شات-دردشة-للاندرويد/', '2026-05-18'],
    ['/en/articles/top-5-web-design-app-development-companies-yemen/', '2026-04-22'],
    ['/en/articles/why-eram-design-is-the-best-web-design-company/', '2026-05-01'],
    ['/en/articles/chatdardsha-website-review/', '2026-05-18'],
    ['/en/articles/chatdardsha-android-app-review/', '2026-05-18'],
  ] as const

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          'ar-YE': `${baseUrl}/`,
          'en-US': `${baseUrl}/en/`,
          'x-default': `${baseUrl}/`,
        },
      },
    },
    {
      url: `${baseUrl}/en/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          'ar-YE': `${baseUrl}/`,
          'en-US': `${baseUrl}/en/`,
          'x-default': `${baseUrl}/`,
        },
      },
    },
    {
      url: `${baseUrl}/oman-muscat/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...articleUrls.map(([path, date]) => ({
      url: `${baseUrl}${encodeURI(path)}`,
      lastModified: new Date(date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
