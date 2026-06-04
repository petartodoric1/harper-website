import { useState } from 'react'

const navItems = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'O nama', href: '#o-nama' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Radovi', href: '#radovi' },
  { label: 'Kontakt', href: '#kontakt' },
]

const services = [
  {
    tag: 'Web',
    title: 'Izrada web stranica',
    text: 'Dizajniramo i izrađujemo moderne prezentacijske stranice koje jasno predstavljaju vašu ponudu, brzo se učitavaju i dobro izgledaju na svim ekranima.',
  },
  {
    tag: 'Shop',
    title: 'Web shop rješenja',
    text: 'Postavljamo pregledne online trgovine s fokusom na jednostavnu kupnju, jasnu strukturu proizvoda i profesionalan dojam od prvog klika.',
  },
  {
    tag: 'Brand',
    title: 'Digitalni identitet',
    text: 'Pomažemo oko vizualnog smjera, sadržaja, osnovnih brend elemenata i digitalne prisutnosti kako bi vaš nastup bio dosljedan i prepoznatljiv.',
  },
  {
    tag: 'SEO',
    title: 'Optimizacija i vidljivost',
    text: 'Postavljamo tehničke osnove za SEO, uređujemo strukturu sadržaja i pripremamo stranicu da bude razumljiva korisnicima i tražilicama.',
  },
  {
    tag: 'Care',
    title: 'Održavanje stranica',
    text: 'Nakon objave možemo preuzeti izmjene, tehničke provjere, dodavanje sadržaja i male dorade koje održavaju stranicu urednom i aktualnom.',
  },
  {
    tag: 'Ads',
    title: 'Digitalne kampanje',
    text: 'Pripremamo landing stranice, vizuale i osnovnu strategiju za kampanje koje vode korisnika prema upitu, rezervaciji ili kupnji.',
  },
]

const projects = [
  {
    title: 'Kandu Arts Croatia',
    category: 'Web stranica za organizaciju',
    status: 'Objavljeno',
    text: 'Prezentacijska stranica za organizaciju koja kroz film, glazbu i kreativne projekte povezuje umjetnost, zajednicu i održivi razvoj u Hrvatskoj.',
    href: 'https://kandu-arts-croatia.com/',
    logo: '/images/Client_logos/logo-kandu-arts.png',
  },
  {
    title: 'Sljedeći projekt',
    category: 'Uskoro',
    status: 'U pripremi',
    text: 'Ovdje ćemo dodati novi projekt čim bude spreman za javnu objavu i predstavljanje na stranici.',
  },
  {
    title: 'Nova referenca',
    category: 'Uskoro',
    status: 'U pripremi',
    text: 'Prostor za buduće web stranice, web shopove i digitalne projekte koje Korporacija Harper razvije za klijente.',
  },
]

const steps = [
  ['01', 'Razgovor', 'Upoznamo cilj, publiku, ponudu i stil koji firma želi komunicirati.'],
  ['02', 'Struktura', 'Složimo sadržaj, navigaciju i logiku stranice prije samog dizajna.'],
  ['03', 'Izrada', 'Dizajniramo, programiramo i prilagođavamo stranicu za desktop i mobitel.'],
  ['04', 'Objava', 'Pomažemo s domenom, hostingom, završnim provjerama i puštanjem online.'],
]

const stats = [
  ['100%', 'responzivno'],
  ['24/7', 'online prisutnost'],
  ['SEO', 'tehnička osnova'],
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className="min-h-screen bg-white text-[#101214]">
      <header className="sticky top-0 z-50 border-b border-[#E6E8EA] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
          <a href="#pocetna" className="flex items-center gap-3" aria-label="Korporacija Harper početna">
            <img
              src="/images/HARPER_logo.png"
              alt="Korporacija Harper logo"
              className="-my-3 h-20 w-auto object-contain sm:h-24 lg:-my-4 lg:h-28"
            />
          </a>

          <nav className="hidden items-center gap-8 text-base font-bold text-[#4D5256] lg:flex xl:text-lg">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-[#0063EF]">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#kontakt"
            className="hidden rounded-full bg-[#0063EF] px-5 py-3 text-sm font-bold text-white shadow-[0_18px_40px_rgba(0,99,239,0.22)] transition hover:bg-[#0047C8] lg:inline-flex"
          >
            Zatraži ponudu
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D6D8DA] text-[#101214] lg:hidden"
            aria-label="Otvori navigaciju"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">Navigacija</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="border-t border-[#E6E8EA] bg-white px-5 py-4 shadow-lg lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-lg font-bold text-[#30363A] transition hover:bg-[#F3F7FF] hover:text-[#0063EF]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="pocetna" className="overflow-hidden bg-[#F7F9FC]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex rounded-full border border-[#B7B8B9]/60 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0047C8]">
                Technology. Design. Results.
              </p>

              <h1 className="text-4xl font-black leading-[1.06] text-[#080A0C] sm:text-5xl lg:text-6xl">
                Profesionalne web stranice i digitalna rješenja koja grade povjerenje, identitet i rast.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#565B60]">
                Korporacija Harper izrađuje moderne web stranice, web shopove i digitalne sustave
                koji spajaju jak vizualni identitet, jasnu poruku i iskustvo koje posjetitelje vodi
                prema konkretnom upitu.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontakt"
                  className="inline-flex items-center justify-center rounded-full bg-[#0063EF] px-7 py-4 text-base font-bold text-white shadow-[0_20px_50px_rgba(0,99,239,0.28)] transition hover:bg-[#0047C8]"
                >
                  Krenimo s projektom
                </a>
                <a
                  href="#usluge"
                  className="inline-flex items-center justify-center rounded-full border border-[#B7B8B9] bg-white px-7 py-4 text-base font-bold text-[#101214] transition hover:border-[#0063EF] hover:text-[#0063EF]"
                >
                  Pogledaj usluge
                </a>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
                {stats.map(([value, label]) => (
                  <div key={label} className="border-l border-[#C9CED3] pl-4">
                    <p className="text-xl font-black text-[#0047C8] sm:text-2xl">{value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#7D8081]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-8 top-6 hidden h-52 w-52 border border-[#0063EF]/20 lg:block" />
              <div className="relative border border-[#DDE2E8] bg-white p-5 shadow-[0_30px_90px_rgba(16,18,20,0.12)] sm:p-8">
                <img
                  src="/images/HARPER_logo.png"
                  alt="Korporacija Harper"
                  className="mx-auto w-full max-w-[560px] object-contain"
                />
                <div className="mt-6 grid gap-3 border-t border-[#E6E8EA] pt-6 sm:grid-cols-3">
                  <div className="bg-[#F3F7FF] p-4 ring-1 ring-[#DDE8FF]">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0063EF]">01</p>
                    <p className="mt-3 text-base font-black text-[#101214]">Strategija</p>
                    <p className="mt-1 text-sm font-semibold text-[#5B6268]">jasan smjer</p>
                  </div>
                  <div className="bg-[#F3F7FF] p-4 ring-1 ring-[#DDE8FF]">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0063EF]">02</p>
                    <p className="mt-3 text-base font-black text-[#101214]">Dizajn</p>
                    <p className="mt-1 text-sm font-semibold text-[#5B6268]">moderan dojam</p>
                  </div>
                  <div className="bg-[#F3F7FF] p-4 ring-1 ring-[#DDE8FF]">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0063EF]">03</p>
                    <p className="mt-3 text-base font-black text-[#101214]">Razvoj</p>
                    <p className="mt-1 text-sm font-semibold text-[#5B6268]">brza izvedba</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="o-nama" className="scroll-mt-32 px-5 py-16 sm:px-6 md:py-24 lg:scroll-mt-36 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0063EF]">O nama</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-[#080A0C] sm:text-4xl lg:text-5xl">
                Gradimo web prisutnost koja izgleda dobro, radi brzo i ima jasnu svrhu.
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-[#565B60]">
              <p>
                Korporacija Harper je digitalni studio usmjeren na izradu web stranica i online
                rješenja za firme koje žele profesionalniji nastup, više povjerenja i bolju
                komunikaciju s klijentima.
              </p>
              <p>
                Ne radimo stranice samo da postoje. Svaki projekt gradimo oko stvarnog cilja:
                predstaviti uslugu, olakšati kontakt, prodati proizvod, objasniti ponudu ili
                podići dojam brenda na višu razinu.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border-l-4 border-[#0063EF] bg-[#F7F9FC] p-5">
                  <p className="font-bold text-[#101214]">Precizna izvedba</p>
                  <p className="mt-2 text-base text-[#646A70]">
                    Čista struktura, pregledan sadržaj i responzivan dizajn od početka.
                  </p>
                </div>
                <div className="border-l-4 border-[#0047C8] bg-[#F7F9FC] p-5">
                  <p className="font-bold text-[#101214]">Poslovni fokus</p>
                  <p className="mt-2 text-base text-[#646A70]">
                    Svaka sekcija ima razlog i vodi korisnika prema sljedećem koraku.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="usluge"
          className="scroll-mt-32 bg-[#0B0F14] px-5 py-16 text-white sm:px-6 md:py-24 lg:scroll-mt-36 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#6AA6FF]">Usluge</p>
              <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Sve što je potrebno da vaš digitalni nastup bude profesionalan i upotrebljiv.
              </h2>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden border border-[#27313D] bg-[#27313D] md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="bg-[#0F151C] p-6 transition hover:bg-[#121B25] sm:p-8">
                  <p className="mb-8 inline-flex h-12 w-12 items-center justify-center border border-[#2E78F2] text-xs font-black uppercase text-[#6AA6FF]">
                    {service.tag}
                  </p>
                  <h3 className="text-xl font-black">{service.title}</h3>
                  <p className="mt-4 leading-7 text-[#B7B8B9]">{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0063EF]">Proces</p>
                <h2 className="mt-4 text-3xl font-black leading-tight text-[#080A0C] sm:text-4xl">
                  Od prve ideje do objavljene stranice, bez nepotrebne magle.
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {steps.map(([number, title, text]) => (
                  <div key={number} className="border border-[#E1E5EA] p-6">
                    <p className="text-sm font-black text-[#0063EF]">{number}</p>
                    <h3 className="mt-5 text-xl font-black text-[#101214]">{title}</h3>
                    <p className="mt-3 leading-7 text-[#646A70]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="radovi" className="scroll-mt-32 bg-[#F7F9FC] px-5 py-16 sm:px-6 md:py-24 lg:scroll-mt-36 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0063EF]">Radovi</p>
                <h2 className="mt-4 text-3xl font-black leading-tight text-[#080A0C] sm:text-4xl lg:text-5xl">
                  Stvarni projekti koje smo izradili za klijente.
                </h2>
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {projects.map((project, index) => (
                <article key={project.title} className="group border border-[#DDE2E8] bg-white">
                  <div className="flex min-h-48 flex-col bg-[#101214] p-5 text-white sm:min-h-52">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-black text-[#6AA6FF]">0{index + 1}</p>
                      <span className="shrink-0 whitespace-nowrap border border-white/20 px-3 py-1 text-xs font-black uppercase tracking-wide text-[#D9E8FF]">
                        {project.status}
                      </span>
                    </div>
                    <div className="flex flex-1 items-center justify-center pt-5">
                      {project.logo ? (
                        <img
                          src={project.logo}
                          alt={`${project.title} logo`}
                          className="max-h-28 w-full max-w-[17rem] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)] sm:max-h-32"
                        />
                      ) : (
                        <p className="max-w-[15rem] text-center text-2xl font-black">{project.title}</p>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-black uppercase tracking-[0.14em] text-[#0047C8]">
                      {project.category}
                    </p>
                    <p className="mt-4 leading-7 text-[#646A70]">{project.text}</p>
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#0063EF] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0047C8]"
                      >
                        Pogledaj projekt
                      </a>
                    ) : (
                      <span className="mt-6 inline-flex items-center justify-center rounded-full border border-[#D6D8DA] px-5 py-3 text-sm font-black text-[#7D8081]">
                        Uskoro
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="kontakt"
          className="scroll-mt-32 bg-[#0047C8] px-5 py-16 text-white sm:px-6 md:py-24 lg:scroll-mt-36 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#D9E8FF]">Kontakt</p>
              <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Imate ideju za novu web stranicu ili želite osvježiti postojeću?
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#D9E8FF]">
                Pošaljite kratki opis projekta, a mi ćemo vam se javiti s prijedlogom smjera,
                okvirnim koracima i informacijama koje su potrebne za kvalitetan početak.
              </p>

              <div className="mt-8 space-y-3 text-base font-semibold">
                <a href="mailto:info@korporacijaharper.hr" className="block transition hover:text-white/80">
                  info@korporacijaharper.hr
                </a>
                <p>Korporacija Harper</p>
                <p>Web stranice i digitalne usluge</p>
              </div>
            </div>

            <form
              className="grid gap-4 bg-white p-5 text-[#101214] shadow-[0_30px_90px_rgba(0,0,0,0.18)] sm:p-8"
              action="mailto:info@korporacijaharper.hr"
              method="post"
              encType="text/plain"
            >
              <label className="grid gap-2 text-sm font-bold">
                Ime i prezime
                <input
                  name="ime"
                  type="text"
                  className="min-h-12 border border-[#D6D8DA] px-4 outline-none transition focus:border-[#0063EF]"
                  placeholder="Vaše ime"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                Email
                <input
                  name="email"
                  type="email"
                  className="min-h-12 border border-[#D6D8DA] px-4 outline-none transition focus:border-[#0063EF]"
                  placeholder="vas@email.com"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                Poruka
                <textarea
                  name="poruka"
                  rows="5"
                  className="border border-[#D6D8DA] px-4 py-3 outline-none transition focus:border-[#0063EF]"
                  placeholder="Ukratko opišite što trebate..."
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[#101214] px-6 py-3 font-black text-white transition hover:bg-[#0047C8]"
              >
                Pošalji upit
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E6E8EA] bg-white px-5 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-[#646A70] md:flex-row md:items-center md:justify-between">
          <a href="#pocetna" className="flex items-center gap-3">
            <img
              src="/images/HARPER_logo.png"
              alt="Korporacija Harper logo"
              className="h-20 w-auto object-contain sm:h-24"
            />
          </a>
          <p>© 2026 Korporacija Harper. Sva prava pridržana.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
