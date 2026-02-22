'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]
  const isDE = locale === 'de'
  const year = new Date().getFullYear()

  const footerLinks = isDE ? [
    {label: 'Impressum', href: `/${locale}/impressum`},
    {label: 'Datenschutz', href: `/${locale}/datenschutz`},
    {label: 'AGB', href: `/${locale}/agb`},
  ] : [
    {label: 'Impressum', href: `/${locale}/impressum`},
    {label: 'Privacy', href: `/${locale}/datenschutz`},
    {label: 'Terms', href: `/${locale}/agb`},
  ]

  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="border-t border-gold-500 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="font-serif text-xl mb-4">Condit Couture</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {isDE 
                  ? 'Premium Patisserie mit französischer Tradition seit 2015. Handwerkliche Qualität trifft moderne Kunstfertigkeit.'
                  : 'Premium pastry with French tradition since 2015. Craftsmanship meets modern artistry.'}
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-gold-400 mb-6">
                {isDE ? 'Navigation' : 'Navigation'}
              </h4>
              <ul className="space-y-3">
                <li><Link href={`/${locale}`} className="text-sm text-gray-400 hover:text-gold-400 transition">{isDE ? 'Home' : 'Home'}</Link></li>
                <li><Link href={`/${locale}/produkte`} className="text-sm text-gray-400 hover:text-gold-400 transition">{isDE ? 'Produkte' : 'Products'}</Link></li>
                <li><Link href={`/${locale}/story`} className="text-sm text-gray-400 hover:text-gold-400 transition">Story</Link></li>
                <li><Link href={`/${locale}/kontakt`} className="text-sm text-gray-400 hover:text-gold-400 transition">{isDE ? 'Kontakt' : 'Contact'}</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-gold-400 mb-6">
                {isDE ? 'Kontakt' : 'Contact'}
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="text-gray-400">
                  <p className="font-semibold mb-1">Condit Couture</p>
                  <p>Musterstraße 123</p>
                  <p>60311 Frankfurt a. M.</p>
                </li>
                <li>
                  <a href="tel:+49691234567" className="text-gray-400 hover:text-gold-400 transition">
                    +49 69 123 45 67
                  </a>
                </li>
                <li>
                  <a href="mailto:info@condit.de" className="text-gray-400 hover:text-gold-400 transition">
                    info@condit.de
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-gold-400 mb-6">
                {isDE ? 'Öffnungszeiten' : 'Hours'}
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>{isDE ? 'Mo – Fr:' : 'Mon – Fri:'} <span className="float-right">08:00 – 19:00</span></li>
                <li>{isDE ? 'Sa:' : 'Sat:'} <span className="float-right">10:00 – 18:00</span></li>
                <li>{isDE ? 'So:' : 'Sun:'} <span className="float-right">{isDE ? 'Geschlossen' : 'Closed'}</span></li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gold-500/30 py-8" />

          {/* Legal Links & Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-xs">
              {footerLinks.map((link) => (
                <Link 
                  key={link.label}
                  href={link.href}
                  className="text-gray-500 hover:text-gold-400 transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="text-xs text-gray-500 text-center md:text-right">
              <p>&copy; {year} Condit Couture. {isDE ? 'Alle Rechte vorbehalten.' : 'All rights reserved.'}</p>
              <p className="mt-1">{isDE ? 'DSGVO konform' : 'GDPR compliant'}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
