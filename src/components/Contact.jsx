import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 text-center">
      <Reveal className="flex flex-col items-center">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-cyan">Contact</h2>
        <p className="mt-4 text-2xl font-semibold text-ink">
          Open to freelance work, collaborations, and new opportunities.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:abdulaziz1998@live.com"
            className="rounded-full bg-cyan px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-105"
          >
            abdulaziz1998@live.com
          </a>
          <a
            href="/cv/Abdulaziz_Ali_Al_Badi_CV.pdf"
            download
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-cyan/50"
          >
            Download CV
          </a>
        </div>
      </Reveal>
    </section>
  )
}
