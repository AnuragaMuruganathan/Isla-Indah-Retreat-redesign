import Image from "next/image";
import Arrow from "@/components/Arrow";
import ExperienceTabs from "@/components/ExperienceTabs";
import Hero from "@/components/Hero";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { email, phoneDisplay, whatsapp } from "@/lib/site";

const retreats = [
  {
    title: "Yoga & Surf",
    nights: "4–7 nights",
    price: "From USD 329",
    description: "Meet your surf coach, then unwind with Yin yoga or meditation.",
    image: "/images/surf.webp",
    alt: "A surfer riding a wave with Monkey Surfing",
  },
  {
    title: "Ocean Explorer",
    nights: "3–6 nights",
    price: "From USD 559",
    description: "Snorkel the reefs around the Nusa islands and look for manta rays.",
    image: "/images/manta.webp",
    alt: "A manta ray near the surface in the Nusa islands",
  },
  {
    title: "Restorative Wellness",
    nights: "4–10 nights",
    price: "From USD 299",
    description: "Pair gentle yoga with Balinese massage and open afternoons.",
    image: "/images/wellness.webp",
    alt: "A restorative wellness group at Indah Oasis",
  },
];

const gallery = [
  { src: "/images/shala.webp", alt: "Yoga inside the Indah Oasis shala", className: "gallery-wide" },
  { src: "/images/breakfast.webp", alt: "A tropical breakfast at Pisang-Pisang Restaurant", className: "gallery-tall" },
  { src: "/images/surf.webp", alt: "Surfing the waves of Nusa Lembongan", className: "" },
  { src: "/images/manta.webp", alt: "A manta ray gliding through clear water", className: "" },
  { src: "/images/yoga-oasis.webp", alt: "Morning yoga practice at Indah Oasis", className: "" },
  { src: "/images/villa-pool.webp", alt: "Floating breakfast in a private villa pool", className: "" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />

        <section id="retreats" className="frame section section-cream" aria-labelledby="retreats-title">
          <div className="shell section-inner">
            <div className="section-heading">
              <h2 id="retreats-title">Find your retreat.</h2>
              <a className="text-link" href={whatsapp("Hello Isla Indah Retreat, I would like to build my own retreat.")} target="_blank" rel="noreferrer">
                Build your own retreat <Arrow diagonal />
              </a>
            </div>
            <div className="retreat-grid">
              {retreats.map((retreat) => (
                <article className="retreat-card" key={retreat.title}>
                  <div className="retreat-image">
                    <Image src={retreat.image} alt={retreat.alt} fill sizes="(max-width: 800px) 100vw, 31vw" />
                  </div>
                  <div className="retreat-body">
                    <div className="retreat-meta"><span>{retreat.nights}</span><span>{retreat.price}</span></div>
                    <h3>{retreat.title}</h3>
                    <p>{retreat.description}</p>
                    <a className="text-link" href={whatsapp(`Hello Isla Indah Retreat, I am interested in the ${retreat.title} package.`)} target="_blank" rel="noreferrer">
                      Check availability <Arrow diagonal />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experiences" className="frame section section-forest" aria-labelledby="experiences-title">
          <div className="shell section-inner">
            <div className="section-heading">
              <h2 id="experiences-title">On the water. On the mat.</h2>
              <a className="text-link text-link-light" href={whatsapp("Hello Isla Indah Retreat, I would like to choose my island experiences.")} target="_blank" rel="noreferrer">
                Choose your experiences <Arrow diagonal />
              </a>
            </div>
            <ExperienceTabs />
          </div>
        </section>

        <section id="stays" className="frame section section-ivory" aria-labelledby="stays-title">
          <div className="shell section-inner">
            <div className="section-heading">
              <h2 id="stays-title">Choose your island stay.</h2>
              <a className="text-link" href={whatsapp("Hello Isla Indah Retreat, I would like to compare your rooms and villas.")} target="_blank" rel="noreferrer">
                Compare stays <Arrow diagonal />
              </a>
            </div>
            <div className="stays-layout">
              <article className="stay-feature">
                <div className="stay-feature-image">
                  <Image src="/images/boutique.webp" alt="Upstairs Boutique Room with a canopy bed and carved furnishings" fill sizes="(max-width: 800px) 100vw, 48vw" />
                </div>
                <div className="stay-copy">
                  <h3>Boutique Rooms</h3>
                  <p>Stay close to the shared pool, yoga classes and Pisang-Pisang Restaurant.</p>
                  <a className="text-link" href={whatsapp("Hello Isla Indah Retreat, I would like to book a Boutique Room.")} target="_blank" rel="noreferrer">Check room dates <Arrow diagonal /></a>
                </div>
              </article>
              <div className="stay-stack">
                <article className="stay-row">
                  <div className="stay-row-image">
                    <Image src="/images/risna.webp" alt="Queen bedroom at Risna Homestay" fill sizes="(max-width: 800px) 100vw, 20vw" />
                  </div>
                  <div className="stay-copy">
                    <h3>Risna Homestay</h3>
                    <p>A simple queen room next door to the retreat in Jungutbatu Village.</p>
                    <a className="text-link" href={whatsapp("Hello Isla Indah Retreat, I would like to book Risna Homestay.")} target="_blank" rel="noreferrer">Check room dates <Arrow diagonal /></a>
                  </div>
                </article>
                <article className="stay-row">
                  <div className="stay-row-image">
                    <Image src="/images/villa-exterior-opt.webp" alt="Private villa exterior beside its pool" fill sizes="(max-width: 800px) 100vw, 20vw" />
                  </div>
                  <div className="stay-copy">
                    <h3>Private Villas</h3>
                    <p>Your own pool and space to spend slow island days together.</p>
                    <a className="text-link" href={whatsapp("Hello Isla Indah Retreat, I would like to book a Private Villa.")} target="_blank" rel="noreferrer">Check villa dates <Arrow diagonal /></a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="dining" className="frame section dining-section" aria-labelledby="dining-title">
          <div className="dining-photo">
            <Image src="/images/breakfast.webp" alt="Tropical breakfast bowl at Pisang-Pisang Restaurant" fill sizes="(max-width: 800px) 100vw, 44vw" />
          </div>
          <div className="dining-copy">
            <h2 id="dining-title">Pisang-Pisang Restaurant</h2>
            <p>Tropical breakfasts, Indonesian curries and fresh juices, with vegetarian and vegan choices.</p>
            <ul className="dining-list">
              <li>Tropical breakfast bowls</li>
              <li>Indonesian curries</li>
              <li>Fresh juices</li>
              <li>Vegetarian and vegan options</li>
            </ul>
            <a className="button button-forest" href={whatsapp("Hello Isla Indah Retreat, could you share the Pisang-Pisang Restaurant menu?")} target="_blank" rel="noreferrer">
              Ask for the menu <Arrow diagonal />
            </a>
          </div>
        </section>

        <section id="offers" className="frame section offer-section" aria-labelledby="offers-title">
          <div className="offer-copy">
            <h2 id="offers-title">A little extra for your island escape.</h2>
            <p>Ask about low-season wellness treats and room upgrades, subject to availability.</p>
            <ul className="offer-list">
              <li>Complimentary wellness treats</li>
              <li>Room upgrades when available</li>
            </ul>
            <a className="button button-forest" href={whatsapp("Hello Isla Indah Retreat, I would like to hear about current low-season privileges.")} target="_blank" rel="noreferrer">
              Discover seasonal offers <Arrow diagonal />
            </a>
          </div>
          <blockquote className="guest-quote">
            <p>“The staff were so kind, accommodating and warm which I really appreciated as a solo traveller.”</p>
            <footer>
              <cite>Indy van Wijk, Yoga &amp; Surf guest</cite>
              <a className="text-link text-link-light" href={whatsapp("Hello Isla Indah Retreat, I would like to know more about the Yoga & Surf retreat.")} target="_blank" rel="noreferrer">Plan a similar stay <Arrow diagonal /></a>
            </footer>
          </blockquote>
        </section>

        <section id="gallery" className="frame section section-cream" aria-labelledby="gallery-title">
          <div className="shell section-inner">
            <div className="section-heading">
              <h2 id="gallery-title">Island life, up close.</h2>
              <a className="text-link" href="#contact">Make it your view <Arrow /></a>
            </div>
            <div className="gallery-grid">
              {gallery.map((image) => (
                <div className={`gallery-item ${image.className}`} key={image.src}>
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 800px) 50vw, 30vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="location" className="frame section section-ivory" aria-labelledby="location-title">
          <div className="shell section-inner location-layout">
            <div className="location-copy">
              <h2 id="location-title">Across the strait from Sanur.</h2>
              <p>From Sanur Harbor to Jungutbatu Village, our team can help arrange the journey.</p>
              <div className="transfer-list">
                <div><h3>Fast boat from Sanur</h3><p>Take a scheduled boat to Nusa Lembongan.</p></div>
                <div><h3>Local transfer</h3><p>Continue from the harbour to Jungutbatu Village.</p></div>
                <div><h3>Booking support</h3><p>Ask our team to coordinate your boat and pickup.</p></div>
              </div>
              <a className="button button-forest" href={whatsapp("Hello Isla Indah Retreat, I would like help arranging transport from Sanur.")} target="_blank" rel="noreferrer">
                Arrange my transfer <Arrow diagonal />
              </a>
            </div>
            <div className="location-photo">
              <Image src="/images/lembongan.webp" alt="Jungutbatu Bay, the arrival point for Nusa Lembongan" fill sizes="(max-width: 800px) 100vw, 55vw" />
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <div className="contact-photo">
            <Image src="/images/lembongan.webp" alt="Clear turquoise water and boats at Jungutbatu Bay" fill sizes="(max-width: 800px) 100vw, 30vw" />
          </div>
          <div className="contact-layout">
            <div>
              <h2 id="contact-title">Your island stay starts here.</h2>
              <p>Tell us your dates and what you would like to experience.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-gold" href={whatsapp()} target="_blank" rel="noreferrer">Plan your retreat <Arrow diagonal /></a>
              <a className="text-link text-link-light" href={`mailto:${email}`}>{email}</a>
            </div>
            <div className="contact-details">
              <a href="tel:+6281237128977">{phoneDisplay}</a>
              <span>Jungutbatu Village, Nusa Lembongan, Bali</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
