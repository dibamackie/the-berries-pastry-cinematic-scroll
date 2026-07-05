import HeroVideo from '../components/HeroVideo'
import ParticleOverlay from '../components/ParticleOverlay'
import ScrollText from '../components/ScrollText'

const chapters = [
  {
    eyebrow: 'Born in the garden',
    title: 'Where Colors Come From Nature',
    copy: 'Deep berry, soft rose, and sun-warmed gold — every shade begins with something real.',
  },
  {
    eyebrow: 'A richer kind of sweetness',
    title: 'Flavours From The Earth',
    copy: 'Ripe fruit, fragrant vanilla, toasted nuts, and fine cacao, composed in perfect balance.',
  },
  {
    eyebrow: 'Made slowly, made beautifully',
    title: 'Handcrafted With Care',
    copy: 'Every layer is folded, finished, and adorned by hand in our small pastry atelier.',
  },
  {
    eyebrow: 'Your story, in every detail',
    title: 'Made For Unforgettable Moments',
    copy: 'One-of-a-kind cakes created for celebrations that deserve to linger in memory.',
  },
]

export default function Home() {
  return (
    <main>
      <section className="hero-scroll" aria-label="The Berries Pastry story">
        <div className="hero-sticky">
          <HeroVideo />
          <ParticleOverlay />

          <header className="site-header">
            <a className="wordmark" href="#top" aria-label="The Berries Pastry home">
              THE BERRIES <span>Pastry</span>
            </a>
            <a className="header-link" href="#contact">Private tastings</a>
          </header>

          <ScrollText chapters={chapters} />

          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll to discover</span>
            <i />
          </div>
        </div>
      </section>

      <section id="contact" className="finale">
        <p className="finale-kicker">The Berries atelier</p>
        <h2>Let us make something<br />extraordinary for you.</h2>
        <div className="finale-actions">
          <a className="button button-solid" href="mailto:hello@theberriespastry.com?subject=Book a tasting">Book Tasting</a>
          <a className="button" href="#gallery">View Gallery</a>
          <a className="button" href="mailto:hello@theberriespastry.com?subject=Custom cake inquiry">Order Custom Cake</a>
        </div>
        <p className="copyright">The Berries Pastry · Toronto · By appointment</p>
      </section>
    </main>
  )
}
