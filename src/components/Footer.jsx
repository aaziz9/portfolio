const cells = [
  { k: 'Title', v: 'Portfolio of Abdulaziz Ali Al Badi', wide: true },
  { k: 'Location', v: 'Muscat, Oman' },
  { k: 'Revision', v: '2026.11' },
  { k: 'Sheet', v: '1 of 1' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-[88rem] px-5 py-10 sm:px-8 lg:px-10">
        <dl className="figures grid grid-cols-2 border border-ink text-sm md:grid-cols-6">
          {cells.map((c, i) => (
            <div
              key={c.k}
              className={`border-ink px-4 py-3 ${c.wide ? 'col-span-2 md:col-span-3' : ''} ${i > 0 ? 'border-t md:border-t-0 md:border-l' : ''} ${i === 2 ? 'border-l md:border-l' : ''}`}
            >
              <dt className="label text-ink-soft">{c.k}</dt>
              <dd className="mt-0.5 font-semibold">{c.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </footer>
  )
}
