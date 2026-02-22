import type {Metadata} from 'next'
import {EB_Garamond, Montserrat, JetBrains_Mono} from 'next/font/google'
import '../globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'
import {notFound} from 'next/navigation'

const ebGaramond = EB_Garamond({subsets: ['latin'], variable: '--font-serif'})
const montserrat = Montserrat({subsets: ['latin'], variable: '--font-sans'})
const jetbrains = JetBrains_Mono({subsets: ['latin'], variable: '--font-mono'})

export const metadata: Metadata = {title: 'Condit Couture', description: 'Premium pastry in Frankfurt'}

export const generateStaticParams = () => [
  {locale: 'de'}, {locale: 'en'}
]

export default async function RootLayout({children, params}: {children: React.ReactNode; params: Promise<{locale: string}>}) {
  const {locale} = await params
  if (!['de', 'en'].includes(locale)) notFound()
  return (
    <html lang={locale} className={`${ebGaramond.variable} ${montserrat.variable} ${jetbrains.variable}`}>
      <head><meta charSet="utf-8"/></head>
      <body>
        <Navigation/>
        <main>{children}</main>
        <Footer/>
        <CookieBanner/>
      </body>
    </html>
  )
}