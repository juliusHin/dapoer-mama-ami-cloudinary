import { useEffect, useMemo, useState } from 'react'
import { Search, SearchX } from 'lucide-react'
import { getSettings, getMenus, getEvents, FALLBACK_SETTINGS } from '../services/firebase.js'
import { isCampaignActive } from '../services/campaign.js'
import Navbar from '../components/Navbar.jsx'
import PoBanner from '../components/PoBanner.jsx'
import CampaignSection from '../components/CampaignSection.jsx'
import Hero from '../components/Hero.jsx'
import Countdown from '../components/Countdown.jsx'
import DietInfo from '../components/DietInfo.jsx'
import MenuCard from '../components/MenuCard.jsx'
import EventSection from '../components/EventSection.jsx'
import Footer from '../components/Footer.jsx'
import PlaceholderArt from '../components/PlaceholderArt.jsx'

// Kartu contoh saat katalog masih kosong — hilang otomatis begitu menu asli masuk.
const DEMO_MENUS = [
  ['Contoh Lauk Utama', 'rendang jamur suwir'],
  ['Contoh Paket Nasi', 'nasi bakar kemangi'],
  ['Contoh Camilan', 'risoles mayon'],
]

function DemoCard({ title, seed }) {
  return (
    <div className="border-2 border-ink/80 bg-white p-3 shadow-hard">
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        <PlaceholderArt label={title} seed={seed} />
      </div>
      <h3 className="font-hand px-1 pt-3 text-center text-xl text-muted">{title}</h3>
    </div>
  )
}

function MenuSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="animate-pulse border-2 border-ink/80 bg-white p-3 shadow-hard">
          <div className="aspect-[4/3] bg-sand" />
          <div className="space-y-2 px-1 pb-1 pt-3">
            <div className="h-4 w-24 rounded bg-sand" />
            <div className="h-5 w-40 rounded bg-sand" />
            <div className="h-4 w-20 rounded bg-sand" />
            <div className="h-10 w-full rounded-lg bg-sand" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS)
  const [menus, setMenus] = useState(null)
  const [events, setEvents] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('Semua')
  const [veganOnly, setVeganOnly] = useState(false)

  useEffect(() => {
    getSettings().then(setSettings)
    getMenus().then(setMenus).catch(() => setMenus([]))
    getEvents().then(setEvents).catch(() => setEvents([]))
  }, [])

  const poOpen = settings.po_status === 'buka'
  const campaignActive = isCampaignActive(settings)
  const hampers = useMemo(
    () => (menus || []).filter((m) => m.category === 'Hampers Natal'),
    [menus],
  )
  const categories = useMemo(
    () => ['Semua', ...new Set((menus || []).map((m) => m.category).filter(Boolean))],
    [menus],
  )

  const filtered = useMemo(() => {
    let list = menus || []
    if (q.trim()) {
      const needle = q.trim().toLowerCase()
      list = list.filter((m) => m.name.toLowerCase().includes(needle) || (m.description || '').toLowerCase().includes(needle))
    }
    if (category !== 'Semua') list = list.filter((m) => m.category === category)
    if (veganOnly) list = list.filter((m) => (m.diet_labels || []).includes('Bisa Request Vegan'))
    return list
  }, [menus, q, category, veganOnly])

  return (
    <>
      <Navbar />
      <PoBanner settings={settings} />
      {campaignActive && (
        <CampaignSection name={settings.campaign_name} items={hampers} waNumber={settings.whatsapp_number} />
      )}

      <Hero campaignActive={campaignActive} />
      {campaignActive && <Countdown end={settings.campaign_end} label={settings.campaign_name} />}

      {menus?.length > 0 && (
        <div className="overflow-hidden border-y-2 border-ink/10 bg-white py-2" aria-hidden="true">
          <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-hand text-xl text-brand">
            {[...menus, ...menus].map((m, i) => (
              <span key={i}>{m.name} &#10038;</span>
            ))}
          </div>
        </div>
      )}

      <DietInfo summary={settings.kitchen_rules_summary} />

      <section id="katalog" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="font-heading text-2xl font-bold text-brand">Katalog Menu & Portofolio</h2>

        <div className="mt-4 flex flex-col gap-3">
          <label className="relative block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nama menu... (misal: jamur, rendang, nasi)"
              className="w-full rounded-full border border-sand bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-brand"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${category === c ? 'bg-brand text-white' : 'bg-white text-muted hover:bg-sand'}`}
              >
                {c}
              </button>
            ))}
            <button
              onClick={() => setVeganOnly((v) => !v)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${veganOnly ? 'bg-cta text-white' : 'bg-white text-muted hover:bg-sand'}`}
            >
              Bisa Request Vegan
            </button>
          </div>
        </div>

        <div className="mt-6">
          {menus === null ? (
            <MenuSkeleton />
          ) : menus.length === 0 ? (
            <div>
              <p className="font-hand mb-4 text-lg text-muted">
                contoh tampilan — menu asli menyusul, tanya dulu aja ya lewat WhatsApp
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {DEMO_MENUS.map(([title, seed]) => (
                  <DemoCard key={title} title={title} seed={seed} />
                ))}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center text-sm text-muted">
              <SearchX className="mx-auto mb-2 h-6 w-6" aria-hidden="true" />
              Menu tidak ditemukan, coba kata kunci lain.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m) => (
                <MenuCard key={m.id} menu={m} poOpen={poOpen} waNumber={settings.whatsapp_number} />
              ))}
            </div>
          )}
        </div>
      </section>

      <EventSection events={events} waNumber={settings.whatsapp_number} />
      <Footer waNumber={settings.whatsapp_number} />
    </>
  )
}
