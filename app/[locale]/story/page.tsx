
'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

export default function Page() {
  const pathname = usePathname()
  const locale = pathname.split('/')[1]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-6xl md:text-7xl mb-8">Von Null zu Leidenschaft</h1>
          <p className="text-xl text-gray-700">Das ist die Geschichte von Condit Couture – einer Edelkonditorei, die nicht nach Plan entstand, sondern nach Leidenschaft.</p>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-20 px-4 bg-gold-50">
        <div className="max-w-4xl mx-auto space-y-16">
          <div>
            <h2 className="font-serif text-4xl mb-4"><span className="text-gold-600">März 2015</span> – Die Gründung</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Wir gründeten Condit Couture aus dem Niz heraus. Eigentlich hatten wir niemals Interesse daran, eine „klassische Konditorei" zu gründen. Es heißt: „klassische Konditoreien seien ein aussterbendes Segment". Wir dachten anders.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Wir fokussierten das Liefergeschäft mit Fokus auf französische Patisserie. Parallel starteten wir einen kleinen Backstubenverkauf – immer an den Wochenenden. Feine Torten, Kuchen, Patisserie … alles direkt aus dem Ofen.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-4xl mb-4">Schnelles Wachstum</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Unser Start? Recht erfolgreich. Unser Team wuchs schnell um eine Konditorin. Und auch das Thema Ausbildung rückte näher. Bis dann – wie aus heiterem Himmel – die Möglichkeit gegeben wurde: eine kleine Konditorei an einem großartigen Standort zu eröffnen.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Recht schnell backten wir etwas mehr und ließen uns dazu hinreißen, ein weiteres Café zu eröffnen. Natürlich in unserer Produktionsheimat: Langen.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-4xl mb-4">Unser Team</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Wir sind ein kleines, feines, schlagkräftiges Team. Jeder Einzelne blickt über das eigene Backblech hinaus und engagiert sich für den Anderen. Eine höchst eindrucksvolle Truppe.
            </p>
            <p className="text-gray-700 leading-relaxed italic">
              Und der Rest? Wird Geschichte.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-4xl mb-6">Was uns ausmacht</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {title: 'Handwerk', desc: 'Wir backen nicht mit Maschinen – wir backen mit Leidenschaft.'},
                {title: 'Innovation', desc: 'Tradition und Moderne gehen Hand in Hand.'},
                {title: 'Team', desc: 'Wir sind kein Unternehmen – wir sind eine Familie.'}
              ].map((item, i) => (
                <div key={i} className="border-t-2 border-gold-500 pt-6">
                  <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-black text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-5xl mb-6">Besuche uns</h2>
          <p className="text-gray-300 mb-8 text-lg">Erlebe unsere Leidenschaft persönlich. Jeden Tag. In unseren Cafés in Frankfurt und Langen.</p>
          <Link href={`/${locale}/kontakt`} className="inline-block px-8 py-4 bg-gold-500 text-black font-semibold rounded hover:bg-gold-600 transition">
            Zur Kontakt-Seite
          </Link>
        </div>
      </section>
    </div>
  )
}
