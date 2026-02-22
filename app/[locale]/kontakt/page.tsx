
'use client'
import {useState} from 'react'

export default function Page() {
  const [formData, setFormData] = useState({name: '', email: '', message: ''})
  const [status, setStatus] = useState('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')
    await new Promise(r => setTimeout(r, 1000))
    setStatus('success')
    setFormData({name: '', email: '', message: ''})
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-6xl md:text-7xl mb-8">Kontakt</h1>
          <p className="text-xl text-gray-700">Du hast Fragen oder möchtest eine Anfrage stellen? Kontaktiere uns direkt.</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4 bg-gold-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="font-serif text-3xl mb-8">Kontakt-Infos</h2>
              
              <div className="mb-12">
                <h3 className="font-semibold text-lg mb-4">Café & Verkauf</h3>
                <p className="text-gray-700 mb-2">Musterstraße 123</p>
                <p className="text-gray-700 mb-4">60311 Frankfurt a. M.</p>
                <p className="font-semibold mb-2">Telefon:</p>
                <p className="text-gray-700 mb-6"><a href="tel:+49691234567" className="hover:text-gold-600">+49 69 123 45 67</a></p>
                <p className="font-semibold mb-2">E-Mail:</p>
                <p className="text-gray-700"><a href="mailto:info@condit.de" className="hover:text-gold-600">info@condit.de</a></p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Öffnungszeiten</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>Mo – Fr: 08:00 – 19:00</li>
                  <li>Sa: 10:00 – 18:00</li>
                  <li>So: Geschlossen</li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:border-gold-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">E-Mail</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded focus:border-gold-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Nachricht</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className="w-full px-4 py-2 border border-gray-300 rounded focus:border-gold-500 focus:outline-none" />
              </div>
              <button type="submit" disabled={status === 'submitting'} className="w-full px-6 py-3 bg-black text-white font-semibold rounded hover:bg-gold-600 transition disabled:opacity-50">
                {status === 'submitting' ? 'Wird versendet...' : 'Senden'}
              </button>
              {status === 'success' && <p className="text-green-600 font-semibold">✓ Danke für deine Nachricht!</p>}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
