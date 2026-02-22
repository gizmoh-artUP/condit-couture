'use client'
import {useState} from 'react'
import Image from 'next/image'
import {ChevronDown} from 'lucide-react'

const products = [
  {
    id: 1,
    title: 'Signature Torte',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&h=600&fit=crop',
    price: '€45',
    category: 'Torten',
    description: 'Unsere berühmte französische Schokoladentorte mit feiner Ganache und handverlesenen Zutaten.',
    details: ['Durchmesser: 20cm', 'Für 8-10 Personen', 'Lagerung: 2-3 Tage kühl', 'Vegan möglich']
  },
  {
    id: 2,
    title: 'Saisonale Patisserie',
    image: 'https://images.unsplash.com/photo-1620980776848-84ac10194945?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'ab €5',
    category: 'Patisserie',
    description: 'Feine französische Gebäcke, täglich frisch gebacken. Mit saisonalen Früchten und Crèmen.',
    details: ['Täglich frisch', 'Saisonale Zutaten', 'Handwerkliche Fertigung', 'Viele Varianten']
  },
  {
    id: 3,
    title: 'Macarons & Petit Fours',
    image: 'https://images.unsplash.com/photo-1597905733802-7bec89b471b6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'ab €2,50',
    category: 'Patisserie',
    description: 'Kleine, feine Kostbarkeiten. Bunte Macarons und edle Petit Fours für jeden Anlass.',
    details: ['Handgemacht', 'Natürliche Farben', '6er Box oder einzeln', 'Viele Sorten']
  },
  {
    id: 4,
    title: 'Hochzeitstorten',
    image: 'https://images.unsplash.com/photo-1559373098-e1caaccae791?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'auf Anfrage',
    category: 'Torten',
    description: 'Individuelle Kreationen für deinen besonderen Tag. Beratung und Verkostung möglich.',
    details: ['Individuelle Designs', 'Bis 100+ Personen', 'Geschmacksberatung', 'Lieferung möglich']
  },
  {
    id: 5,
    title: 'Schokoladenträume',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'ab €4',
    category: 'Patisserie',
    description: 'Begrenzte Editionen mit exklusiven Geschmackskombinationen. Nur während der Saison.',
    details: ['Limitiert verfügbar', 'Neue Kreationen', 'Frische Saisonfrüchte', 'Online bestellbar']
  },
  {
    id: 6,
    title: 'Croissants & Gebäck',
    image: 'https://images.unsplash.com/photo-1589988802149-7f9cb13a468e?q=80&w=1941&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    price: 'ab €2',
    category: 'Kuchen',
    description: 'Französische Klassiker aus butterreichem Blätterteig. Handgerollt und frisch gebacken.',
    details: ['Täglich frisch', 'Pur Butter', 'Mehrere Varianten', 'Auch süß & pikant']
  }
]

const categories = ['Torten', 'Patisserie', 'Kuchen']

export default function ProdukteePage() {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const filteredProducts = selectedCategories.length === 0
    ? products
    : products.filter(product => selectedCategories.includes(product.category))

  return (
    <div className="pt-20">
      {/* Header with Background Image */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&h=600&fit=crop"
            alt="Products Header"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <p className="font-mono text-sm mb-4 uppercase tracking-widest">Handwerk</p>
          <h1 className="font-serif text-6xl md:text-7xl mb-4">Unsere Produkte</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Jedes Stück ist eine kleine Kunstwerk. Täglich frisch, mit besten Zutaten und viel Leidenschaft.
          </p>
        </div>
      </section>

      {/* Products Grid with Filter */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Minimal Filter Bar */}
          <div className="mb-12 pb-8 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-widest text-gray-500 font-mono">Filter</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => toggleCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-light transition-all ${
                        selectedCategories.includes(category)
                          ? 'bg-gold-500 text-black font-medium'
                          : 'border border-gray-300 text-gray-700 hover:border-gold-500 hover:text-gold-600'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-black">{filteredProducts.length}</span>
                  {' '}
                  <span className="text-gray-500">Produkt{filteredProducts.length !== 1 ? 'e' : ''}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group cursor-pointer"
                onClick={() => setExpandedId(expandedId === product.id ? null : product.id)}
              >
                {/* Card Container */}
                <div className="relative bg-white rounded-lg overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    boxShadow: expandedId === product.id 
                      ? '0 20px 40px rgba(184, 149, 80, 0.15)' 
                      : '0 4px 15px rgba(0, 0, 0, 0.08)',
                    transform: expandedId === product.id 
                      ? 'translateY(-8px)' 
                      : 'translateY(0)'
                  }}
                >
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Category Tag - Top Left */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className="bg-gold-500 text-black px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider shadow-lg">
                        {product.category}
                      </div>
                    </div>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-serif text-xl group-hover:text-gold-600 transition-colors">
                        {product.title}
                      </h3>
                      <span className="text-gold-600 font-semibold text-sm">{product.price}</span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Expandable Details */}
                    <div className={`overflow-hidden transition-all duration-300 ease-out ${
                      expandedId === product.id ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="border-t border-gold-200 pt-4 mt-4">
                        <ul className="space-y-2">
                          {product.details.map((detail, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Click Indicator */}
                    <div className="flex items-center gap-2 text-gold-600 mt-4 text-sm font-light">
                      <span>Details</span>
                      <ChevronDown 
                        size={16} 
                        className={`transition-transform duration-300 ${
                          expandedId === product.id ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Keine Produkte in dieser Kategorie gefunden.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gold-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl mb-6">Bestellung & Beratung</h2>
          <p className="text-gray-700 text-lg mb-8">
            Gerne beraten wir dich persönlich. Besuche uns oder kontaktiere uns für spezielle Wünsche und Bestellungen.
          </p>
          <a href="/kontakt" className="inline-block px-8 py-4 bg-black text-white rounded hover:bg-gold-600 transition font-semibold">
            Kontakt aufnehmen
          </a>
        </div>
      </section>
    </div>
  )
}
