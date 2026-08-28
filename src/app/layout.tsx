import { Inter, Tajawal } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const tajawal = Tajawal({ weight: ['400', '700'], subsets: ['arabic'], variable: '--font-tajawal', display: 'swap' })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${tajawal.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary selection:text-white">
        <script src="/chatdardsha-floating-ad.js" defer />
        {children}
      </body>
    </html>
  )
}
