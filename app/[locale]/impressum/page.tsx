'use client'
import {usePathname} from 'next/navigation'

export default function ImpressumPage() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]
  const isDE = locale === 'de'

  if (!isDE) {
    return (
      <div className="pt-20 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-5xl mb-8">Imprint</h1>
          
          <div className="prose prose-invert max-w-none space-y-6">
            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4">Provider Information</h2>
              <p>Condit Couture<br/>Musterstraße 123<br/>60311 Frankfurt a. M.<br/>Germany</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4">Contact</h2>
              <p>Phone: +49 69 123 45 67<br/>Email: info@condit.de</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4">Business Owner</h2>
              <p>Condit Couture GmbH<br/>Managing Director: [Name]<br/>Tax ID: [Number]<br/>Commercial Register: [Details]</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4">Liability</h2>
              <p>As a service provider, we are liable for our own content on these pages according to general laws (§ 7 TMG). However, service providers are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4">Copyright</h2>
              <p>The content and works on these pages created by the site operators are subject to German copyright law. Duplication, processing, distribution, and any form of utilization outside the limits of copyright law require written permission from the author or creator.</p>
            </section>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-5xl mb-8">Impressum</h1>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">Anbieterinformation</h2>
            <p>Condit Couture<br/>Musterstraße 123<br/>60311 Frankfurt a. M.<br/>Deutschland</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">Kontakt</h2>
            <p>Telefon: +49 69 123 45 67<br/>E-Mail: info@condit.de</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">Geschäftsführer</h2>
            <p>Condit Couture GmbH<br/>Geschäftsführer: [Name]<br/>Umsatzsteuer-ID: [Nummer]<br/>Handelsregister: [Angaben]</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">Haftung für Inhalte</h2>
            <p>Als Diensteanbieter sind wir gemäß § 7 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Diensteanbieter sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">Urheberrecht</h2>
            <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des Autors oder Urhebers.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">Haftung für Links</h2>
            <p>Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
