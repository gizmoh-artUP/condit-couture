'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const products = [
  {
    id: 1,
    title: 'Signature Torte',
    quote: '"Schokolade ist nicht nur Essen, es ist Philosophie."',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&h=600&fit=crop'
  },
  {
    id: 2,
    title: 'Saisonale Patisserie',
    quote: '"Jede Jahreszeit erzählt eine Geschichte."',
    image: 'https://images.unsplash.com/photo-1620980776848-84ac10194945?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 3,
    title: 'Macarons & Petit Fours',
    quote: '"Klein aber fein – Perfektion im Detail."',
    image: 'https://images.unsplash.com/photo-1597905733802-7bec89b471b6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 4,
    title: 'Hochzeitstorten',
    quote: '"Süß wie die Liebe selbst."',
    image: 'https://images.unsplash.com/photo-1604702433171-33756f3f3825?q=80&w=2005&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 5,
    title: 'Kaffee & Kuchen',
    quote: '"Liebe, die man schmeckt."',
    image: 'https://images.unsplash.com/photo-1514481538271-cf9f99627ab4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
]

export default function ProductCarousel() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const handleNext = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % products.length)
  }

  const handlePrev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + products.length) % products.length)
  }

  useEffect(() => {
    const timer = setTimeout(handleNext, 5000)
    return () => clearTimeout(timer)
  }, [current])

  return (
    <div className="relative w-full h-96 md:h-[500px] bg-black rounded-lg overflow-hidden group">
      {/* Images */}
      <div className="relative w-full h-full">
        {products.map((product, idx) => (
          <div
            key={product.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              idx === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover"
              priority={idx === current}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
        <p className="text-gold-400 font-mono text-sm mb-2 uppercase tracking-widest">
          {current + 1} / {products.length}
        </p>
        <h3 className="font-serif text-4xl md:text-5xl mb-4">{products[current].title}</h3>
        <p className="text-lg md:text-xl text-gray-200 italic">{products[current].quote}</p>
      </div>

      {/* Navigation */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-gold-500/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-gold-500/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {products.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > current ? 1 : -1)
              setCurrent(idx)
            }}
            className={`w-3 h-3 rounded-full transition-all ${
              idx === current ? 'bg-gold-500 w-8' : 'bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
