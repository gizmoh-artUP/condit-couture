'use client'
import {usePathname} from 'next/navigation'

export default function AGBPage() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]
  const isDE = locale === 'de'

  if (!isDE) {
    return (
      <div className="pt-20 pb-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-5xl mb-8">Terms and Conditions</h1>
          
          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">1. General Information</h2>
              <p>These Terms and Conditions regulate the use of our website and the services offered by Condit Couture.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">2. Use of Website</h2>
              <p>The user agrees to use the website only for lawful purposes and in a way that does not infringe upon the rights of others or restrict their use and enjoyment of the website. Prohibited behavior includes:</p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Harassing or causing distress or inconvenience to any person</li>
                <li>Obscene or abusive language or materials</li>
                <li>Disrupting the normal flow of dialogue within our website</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">3. Intellectual Property Rights</h2>
              <p>Unless otherwise stated, Condit Couture owns the intellectual property rights for all material on this website. All intellectual property rights are reserved. You may access this from the website for personal use, subject to restrictions set in these terms and conditions.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">4. User Comments</h2>
              <p>In these website Standard Terms and Conditions, User Comments shall mean any audio, video, text, images or other material you choose to display on this website. By displaying User Comments, you grant Condit Couture a non-exclusive, worldwide irrevocable license to use, reproduce, adapt, publish, and distribute it in any media.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">5. Limitation of Liability</h2>
              <p>In no event shall Condit Couture, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this website whether such liability is under contract. Condit Couture, including its officers, directors and employees will not be liable to you in relation to the contents of, or use of, or otherwise in connection with, this website for any indirect, special or consequential loss.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">6. Indemnification</h2>
              <p>You hereby indemnify to the fullest extent Condit Couture from and against any and/or all liabilities, costs, demands, causes of action, damages, lawsuits, judgments, legal fees and other expenses arising out of your breach of any representation, warranty or undertaking provided in these Terms and Conditions.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">7. Severability</h2>
              <p>If any provision of these Terms and Conditions is found to be invalid under any applicable law, such provisions shall be deleted without affecting the remaining provisions herein.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">8. Variation of Terms</h2>
              <p>Condit Couture is permitted to revise these Terms and Conditions for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms and Conditions.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">9. Entire Agreement</h2>
              <p>These Terms and Conditions, including any legal notices and disclaimers contained on this website, constitute the entire agreement between you and Condit Couture.</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mt-8 mb-4 text-black">10. Contact Information</h2>
              <p>If you have any questions about these Terms and Conditions, please contact us at: info@condit.de</p>
            </section>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-5xl mb-8">Allgemeine Geschäftsbedingungen (AGB)</h1>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">1. Allgemeine Informationen</h2>
            <p>Diese Allgemeinen Geschäftsbedingungen regeln die Nutzung unserer Website und der von Condit Couture angebotenen Dienstleistungen.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">2. Nutzung der Website</h2>
            <p>Der Nutzer erklärt sich damit einverstanden, die Website nur für rechtmäßige Zwecke und auf eine Weise zu nutzen, die die Rechte anderer nicht verletzt oder deren Nutzung der Website beeinträchtigt. Verbotenes Verhalten umfasst:</p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>Belästigung oder Verursachung von Verdruss oder Unannehmlichkeiten für andere Personen</li>
              <li>Obszöne oder beleidigende Sprache oder Materialien</li>
              <li>Störung des normalen Gesprächsflusses auf unserer Website</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">3. Geistige Eigentumsrechte</h2>
            <p>Sofern nicht anders angegeben, besitzt Condit Couture die Rechte am geistigen Eigentum für alle Materialien auf dieser Website. Alle Rechte am geistigen Eigentum sind vorbehalten. Du darfst auf diese von der Website zugreifen, um sie persönlich zu nutzen, vorbehaltlich der in diesen Bedingungen festgelegten Einschränkungen.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">4. Nutzerkommentare</h2>
            <p>In diesen Standard-Bedingungen für die Website bedeuten Nutzerkommentare alle Audio-, Video-, Text-, Bild- oder andere Materialien, die du auf dieser Website anzeigen wählst. Durch die Anzeige von Nutzerkommentaren gewährst du Condit Couture eine nicht-exklusive, weltweite, unwiderrufliche Lizenz zur Nutzung, Vervielfältigung, Anpassung, Veröffentlichung und Verbreitung in allen Medien.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">5. Haftungsbeschränkung</h2>
            <p>Condit Couture und keine ihrer Mitarbeiter oder Vertreter haften für etwas, das sich aus deiner Nutzung dieser Website ergibt oder damit zusammenhängt, sei es eine vertragliche Haftung. Condit Couture haftet dir gegenüber nicht für indirekte, besondere oder Folgeschäden.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">6. Schadloshaltung</h2>
            <p>Du erklärst dich hiermit bereit, Condit Couture umfassend von allen Haftungen, Kosten, Ansprüchen, Schadensersatzforderungen und anderen Ausgaben freizustellen, die sich aus deinem Verstoß gegen eine Darstellung, Zusicherung oder Zusage in diesen Bedingungen ergeben.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">7. Salvatorische Klausel</h2>
            <p>Falls eine Bestimmung dieser Bedingungen nach geltendem Recht für ungültig befunden wird, wird diese Bestimmung gelöscht, ohne dass die übrigen Bestimmungen beeinträchtigt werden.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">8. Änderung der Bedingungen</h2>
            <p>Condit Couture ist berechtigt, diese Bedingungen für seine Website jederzeit ohne vorherige Ankündigung zu überarbeiten. Durch die Nutzung dieser Website stimmst du zu, an die zum jeweiligen Zeitpunkt geltende Version dieser Bedingungen gebunden zu sein.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">9. Gesamte Vereinbarung</h2>
            <p>Diese Bedingungen, einschließlich aller rechtlichen Hinweise und Haftungsausschlüsse auf dieser Website, stellen die gesamte Vereinbarung zwischen dir und Condit Couture dar.</p>
          </section>

          <section>
            <h2 className="font-serif text-2xl mt-8 mb-4 text-black">10. Kontaktinformationen</h2>
            <p>Wenn du Fragen zu diesen Bedingungen hast, kontaktiere uns unter: info@condit.de</p>
          </section>
        </div>
      </div>
    </div>
  )
}
