'use client'
import {useState, useEffect} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {X} from 'lucide-react'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [cookieSettings, setCookieSettings] = useState({
    essential: true,
    analytics: false,
    marketing: false
  })
  const pathname = usePathname()
  const locale = pathname.split('/')[1]
  const isDE = locale === 'de'

  useEffect(() => {
    const consent = localStorage?.getItem('cookie-consent')
    if (!consent) setIsVisible(true)
  }, [])

  if (!isVisible) return null

  const handleAcceptAll = () => {
    const settings = {
      essential: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
      version: '1'
    }
    localStorage?.setItem('cookie-consent', JSON.stringify(settings))
    setIsVisible(false)
  }

  const handleRejectAll = () => {
    const settings = {
      essential: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      version: '1'
    }
    localStorage?.setItem('cookie-consent', JSON.stringify(settings))
    setIsVisible(false)
  }

  const handleSaveSettings = () => {
    localStorage?.setItem('cookie-consent', JSON.stringify({
      ...cookieSettings,
      timestamp: new Date().toISOString(),
      version: '1'
    }))
    setShowSettings(false)
    setIsVisible(false)
  }

  return (
    <>
      {/* Main Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 border-t-2 border-gold-500 p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="text-white flex-1">
              <h3 className="font-serif text-lg mb-2">
                {isDE ? '🍪 Datenschutz & Cookies' : '🍪 Privacy & Cookies'}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {isDE 
                  ? 'Wir nutzen Cookies zur Verbesserung deines Nutzungserlebnisses und zur Analyse. Deine Zustimmung ist freiwillig.'
                  : 'We use cookies to improve your experience and for analytics. Your consent is voluntary.'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleRejectAll}
                className="px-6 py-2.5 text-sm border border-gold-500 text-gold-400 hover:bg-gold-500/10 rounded transition font-light whitespace-nowrap"
              >
                {isDE ? 'Ablehnen' : 'Reject'}
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="px-6 py-2.5 text-sm border border-gray-500 text-gray-400 hover:border-gray-300 hover:text-gray-300 rounded transition font-light whitespace-nowrap"
              >
                {isDE ? 'Cookies' : 'Cookies'}
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-8 py-2.5 text-sm bg-gold-500 text-black font-semibold rounded hover:bg-gold-600 transition whitespace-nowrap"
              >
                {isDE ? 'Akzeptieren' : 'Accept'}
              </button>
            </div>
          </div>

          {/* Footer Text */}
          <div className="text-xs text-gray-500 mt-4 pt-4 border-t border-gray-700">
            <p>
              {isDE 
                ? 'Alle Daten werden DSGVO-konform verarbeitet.'
                : 'All data is processed GDPR-compliant.'}
            </p>
          </div>
        </div>
      </div>

      {/* Cookie Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70"
            onClick={() => setShowSettings(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-8 max-h-96 overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setShowSettings(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X size={24} />
            </button>

            <h2 className="font-serif text-2xl mb-6">{isDE ? 'Cookie-Einstellungen' : 'Cookie Settings'}</h2>

            {/* Cookie Options */}
            <div className="space-y-4 mb-8">
              {/* Essential */}
              <div className="border border-gray-300 p-4 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={true}
                    disabled
                    className="w-5 h-5"
                  />
                  <div>
                    <p className="font-semibold text-black">
                      {isDE ? 'Notwendige Cookies' : 'Essential Cookies'}
                    </p>
                    <p className="text-xs text-gray-600">
                      {isDE ? 'Erforderlich für die Funktionalität' : 'Required for functionality'}
                    </p>
                  </div>
                </label>
              </div>

              {/* Analytics */}
              <div className="border border-gray-300 p-4 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cookieSettings.analytics}
                    onChange={(e) => setCookieSettings({...cookieSettings, analytics: e.target.checked})}
                    className="w-5 h-5"
                  />
                  <div>
                    <p className="font-semibold text-black">
                      {isDE ? 'Analyse-Cookies' : 'Analytics Cookies'}
                    </p>
                    <p className="text-xs text-gray-600">
                      {isDE ? 'Helfen uns, dein Verhalten zu verstehen' : 'Help us understand your behavior'}
                    </p>
                  </div>
                </label>
              </div>

              {/* Marketing */}
              <div className="border border-gray-300 p-4 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cookieSettings.marketing}
                    onChange={(e) => setCookieSettings({...cookieSettings, marketing: e.target.checked})}
                    className="w-5 h-5"
                  />
                  <div>
                    <p className="font-semibold text-black">
                      {isDE ? 'Marketing-Cookies' : 'Marketing Cookies'}
                    </p>
                    <p className="text-xs text-gray-600">
                      {isDE ? 'Personalisierte Inhalte und Werbung' : 'Personalized content and ads'}
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-black rounded hover:bg-gray-50 transition text-sm"
              >
                {isDE ? 'Abbrechen' : 'Cancel'}
              </button>
              <button
                onClick={handleSaveSettings}
                className="flex-1 px-4 py-2 bg-black text-white rounded hover:bg-gold-600 transition text-sm font-semibold"
              >
                {isDE ? 'Speichern' : 'Save'}
              </button>
            </div>

            {/* Privacy Link */}
            <div className="mt-6 pt-6 border-t border-gray-300 text-xs text-gray-600">
              <p>
                {isDE ? (
                  <>Mehr Infos in unserer <Link href={`/${locale}/datenschutz`} className="text-gold-600 hover:text-gold-700 underline">Datenschutzerklärung</Link></>
                ) : (
                  <>Learn more in our <Link href={`/${locale}/datenschutz`} className="text-gold-600 hover:text-gold-700 underline">Privacy Policy</Link></>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
