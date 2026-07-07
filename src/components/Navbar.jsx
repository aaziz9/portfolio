const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-semibold tracking-tight text-ink">
          Abdulaziz<span className="text-cyan">.</span>
        </a>

        <ul className="hidden gap-8 text-sm text-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-cyan">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/cv/Abdulaziz_Ali_Al_Badi_CV.pdf"
          download
          className="rounded-full border border-cyan/50 px-4 py-2 text-sm text-cyan transition-colors hover:bg-cyan/10"
        >
          Download CV
        </a>
      </nav>
    </header>
  )
}
