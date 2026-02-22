'use client'
import {usePathname} from 'next/navigation'

export default function DatenschutzPage() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]
  const isDE = locale === 'de'

  if (!isDE) {
    return (
      <div className="pt-20 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-5xl mb-8">Privacy Policy</h1>
          
          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">1. General Information</h2>
              <p>Condit Couture ("we" or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">2. Information We Collect</h2>
              <p>We may collect information about you in a variety of ways. The information we may collect on our website includes:</p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Your name, email address, and contact information when you submit contact forms</li>
                <li>Information about your device and browsing activity through cookies</li>
                <li>Analytics data to help us understand how our website is used</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">3. Use of Information</h2>
              <p>We use the information we collect in the following ways:</p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>To respond to your inquiries and support requests</li>
                <li>To improve our website and services</li>
                <li>To send marketing communications (with your consent)</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">4. Cookies</h2>
              <p>Our website uses cookies to enhance your experience. Essential cookies are necessary for the website to function. Analytics cookies help us understand user behavior. You can control cookie preferences through our cookie banner.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">5. Data Security</h2>
              <p>We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">6. Your Rights</h2>
              <p>Under GDPR, you have the right to:</p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Restrict processing of your information</li>
                <li>Data portability</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">7. Contact</h2>
              <p>For any questions about this Privacy Policy or our privacy practices, please contact us at: info@condit.de</p>
            </section>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-5xl mb-8">Datenschutz</h1>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">1. Allgemeine Informationen</h2>
            <p>Condit Couture ("wir") ist dem Schutz deiner Privatsphäre verpflichtet. Diese Datenschutzerklärung erklärt, wie wir deine Informationen erfassen, nutzen, weitergeben und schützen.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">2. Erhobene Informationen</h2>
            <p>Wir können Informationen über dich auf verschiedene Weise erfassen. Die Informationen, die wir auf unserer Website sammeln können, sind:</p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>Dein Name, E-Mail-Adresse und Kontaktinformationen wenn du Kontaktformulare einreichst</li>
              <li>Informationen über dein Gerät und Browsing-Verhalten durch Cookies</li>
              <li>Analysedaten, um uns zu helfen zu verstehen, wie unsere Website genutzt wird</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">3. Nutzung von Informationen</h2>
            <p>Wir nutzen die erfassten Informationen wie folgt:</p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>Um auf deine Anfragen und Support-Anfragen zu antworten</li>
              <li>Um unsere Website und Dienstleistungen zu verbessern</li>
              <li>Um Marketing-Kommunikation zu versenden (mit deiner Zustimmung)</li>
              <li>Um rechtliche Verpflichtungen zu erfüllen</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">4. Cookies</h2>
            <p>Unsere Website nutzt Cookies um dein Erlebnis zu verbessern. Notwendige Cookies sind erforderlich, damit die Website funktioniert. Analyse-Cookies helfen uns, das Benutzerverhalten zu verstehen. Du kannst deine Cookie-Einstellungen über unser Cookie-Banner kontrollieren.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">5. Datensicherheit</h2>
            <p>Wir implementieren angemessene technische und organisatorische Sicherheitsmaßnahmen um deine personenbezogenen Daten vor unbefugtem Zugriff, Änderung, Offenlegung oder Zerstörung zu schützen.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">6. Deine Rechte</h2>
            <p>Nach DSGVO hast du das Recht auf:</p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>Zugang zu deinen personenbezogenen Daten</li>
              <li>Berichtigung ungenauer Daten</li>
              <li>Löschung deiner Daten</li>
              <li>Einschränkung der Verarbeitung deiner Informationen</li>
              <li>Datenportabilität</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">7. Kontakt</h2>
            <p>Bei Fragen zu dieser Datenschutzerklärung oder unseren Datenschutzpraktiken kontaktiere uns unter: info@condit.de</p>
          </section>
        </div>
      </div>
    </div>
  )
}
