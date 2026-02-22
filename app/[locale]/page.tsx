'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {ArrowRight, Users} from 'lucide-react'
import Image from 'next/image'
import ProductCarousel from '@/components/ProductCarousel'

const latestProducts = [
  {
    id: 4,
    title: 'Hochzeitstorten',
    image: 'https://images.unsplash.com/photo-1629389861081-43cc4f172b0c?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'auf Anfrage'
  },
  {
    id: 5,
    title: 'Saison-Specials',
    image: 'https://images.unsplash.com/photo-1620980776848-84ac10194945?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'ab €8'
  },
  {
    id: 6,
    title: 'Feines & Schokolade',
    image: 'https://images.unsplash.com/photo-1663100143193-bca3e76f81b6?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'ab €5'
  }
]

export default function Home() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]

  return (
    <div className="pt-20">
      {/* Carousel - HERO */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <ProductCarousel />
        </div>
      </section>

      {/* Tagline */}
      <section className="py-16 px-4 bg-gradient-to-br from-white to-gold-50 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-gold-600 font-mono text-sm mb-4 uppercase tracking-widest">Seit 2015</p>
          <h1 className="font-serif text-4xl md:text-5xl mb-4 leading-tight">
            Französische Patisserie in Frankfurt
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Handwerkliche Qualität trifft moderne Kunst. Wir backen nicht für eine Zielgruppe – wir backen für Leidenschaft.
          </p>
        </div>
      </section>

      {/* Latest Products - Preview Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="text-gold-600 font-mono text-sm mb-2 uppercase">Highlights</p>
              <h2 className="font-serif text-4xl">Aktuelle Favoriten</h2>
            </div>
            <Link href={`/${locale}/produkte`} className="inline-flex items-center gap-2 text-black dark:text-white hover:text-gold-600 dark:hover:text-gold-500 font-semibold">
              Alle Produkte <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {latestProducts.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative bg-white dark:bg-zinc-900 rounded-lg overflow-hidden transition-all duration-300 dark:shadow-gold"
                  style={{
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)'
                  }}
                >
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-serif text-xl group-hover:text-gold-600 transition-colors">
                        {product.title}
                      </h3>
                      <span className="text-gold-600 font-semibold text-sm">{product.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Preview */}
      <section className="py-20 px-4 bg-gold-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold-600 font-mono text-sm mb-2 uppercase">Story</p>
              <h2 className="font-serif text-5xl mb-6">Von Null zu Leidenschaft</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                2015 gegründet, sind wir eine kleine Konditorei mit großem Anspruch. Nicht klassisch, sondern bewusst modern.
              </p>
              <p className="text-gray-700 mb-8 leading-relaxed">
                Französische Patisserie trifft auf handwerkliches Können und Leidenschaft. Ein Team, das weiß, worüber es spricht.
              </p>
              <Link href={`/${locale}/story`} className="inline-flex items-center gap-2 text-black dark:text-white hover:text-gold-600 dark:hover:text-gold-500 font-semibold">
                Mehr erfahren <ArrowRight size={20} />
              </Link>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
              <Image
                src="https://www.borkenerzeitung.de/Bilder/Der-Bethmaennchen-Spezialist-und-Konditormeister-Jesco-Mann-736406.jpg"
                alt="Condit Couture Team & Baking"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-gold-600 font-mono text-sm mb-2 uppercase">Kontakt</p>
          <h2 className="font-serif text-5xl mb-12">Besuche uns</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl mb-4">Café & Verkauf</h3>
              <p className="text-gray-700 mb-2">Musterstraße 123</p>
              <p className="text-gray-700 mb-6">60311 Frankfurt a. M.</p>
              <p className="font-semibold mb-4">Öffnungszeiten:</p>
              <ul className="text-gray-700 space-y-2">
                <li>Mo – Fr: 08:00 – 19:00</li>
                <li>Sa: 10:00 – 18:00</li>
                <li>So: Geschlossen</li>
              </ul>
            </div>
            <div className="bg-gold-50 dark:bg-zinc-900 p-8 rounded-lg">
              <Link href={`/${locale}/kontakt`} className="inline-block px-6 py-3 bg-black dark:bg-zinc-800 text-white rounded hover:bg-gold-600 dark:hover:bg-gold-600 transition font-semibold">
                Nachricht senden
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
