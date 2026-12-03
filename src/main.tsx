import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  Menu,
  X,
  Flower2,
  Heart,
  Sun,
  Diamond,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import {
  site,
  rooms,
  facilities,
  experiences,
  testimonials,
  gallery,
  galleryCategories,
  photo,
} from "./config/site";
import { externalUrl, whatsappUrl } from "./lib";
import "./styles.css";

const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/accommodation", "Accommodation"],
  ["/facilities", "Facilities & Amenities"],
  ["/gallery", "Gallery"],
  ["/experiences", "Experiences"],
  ["/contact", "Contact Us"],
];
const descriptions: Record<string, string> = {
  "/": "Discover exceptional comfort, elegant accommodation and warm hospitality at AB Guesthouse.",
  "/about":
    "Discover the hospitality philosophy, mission and values of AB Guesthouse.",
  "/accommodation":
    "Explore accommodation at AB Guesthouse and arrange your stay through MfaroBooking.",
  "/facilities": "Find confirmed facilities and amenities at AB Guesthouse.",
  "/gallery":
    "Explore the visual inspiration for a beautifully considered stay at AB Guesthouse.",
  "/experiences": "Plan time to unwind, reconnect and make your stay your own.",
  "/contact": "Enquire about accommodation and connect with AB Guesthouse.",
};
function Booking({
  children = "Book Your Stay",
  className = "button gold",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const url = externalUrl(site.mfaroBookingUrl);
  return url ? (
    <a
      className={className}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> on MfaroBooking (opens in a new tab)</span>
    </a>
  ) : (
    <Link className={className} to="/booking">
      {children}
    </Link>
  );
}
function Brand() {
  return (
    <Link
      className="brand"
      to="/"
      aria-label="AB AB Guesthouse A beautifully considered stay home"
    >
      <span className="monogram">AB</span>
      <span>
        AB GUESTHOUSE<small>A BEAUTIFULLY CONSIDERED STAY</small>
      </span>
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return (
    <header>
      <div className="header-inner">
        <Brand />
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {nav.map(([url, label]) => (
            <NavLink key={url} to={url}>
              {label}
            </NavLink>
          ))}
          <Booking className="button small gold">Book Now</Booking>
        </nav>
      </div>
    </header>
  );
}
function Photo({
  id,
  alt,
  className = "",
  eager = false,
}: {
  id: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
      <Flower2 />
      <span>AB Guesthouse</span>
    </div>
  ) : (
    <img
      className={className}
      src={photo(id)}
      srcSet={`${photo(id, 640)} 640w, ${photo(id, 1000)} 1000w, ${photo(id, 1800)} 1800w`}
      sizes="(max-width: 700px) 100vw, 65vw"
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      onError={() => setFailed(true)}
    />
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function StockNote() {
  return (
    <p className="stock-note">
      Visual inspiration · Temporary stock photography, not photographs of AB
      Guesthouse.
    </p>
  );
}
function Title({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-title">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}
function CTA() {
  return (
    <section className="cta">
      <Flower2 size={34} />
      <Eyebrow>MAKE ROOM FOR SOMETHING SPECIAL</Eyebrow>
      <h2>Your Perfect Stay Awaits.</h2>
      <p>
        Make your next stay special with the comfort, elegance and hospitality
        of AB Guesthouse.
      </p>
      <div className="actions">
        <Booking />
        <Link className="button outline-light" to="/contact">
          Contact Us
        </Link>
      </div>
      <span className="booking-note">
        Reservations are managed externally by MfaroBooking.
      </span>
    </section>
  );
}
function RoomCards() {
  return rooms.length ? (
    <div className="cards">
      {rooms.map((room) => (
        <article className="room-card" key={room.slug}>
          <img src={room.image} alt={room.name} loading="lazy" />
          <div>
            <h3>{room.name}</h3>
            <p>{room.description}</p>
            <ul>
              {room.facilities.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="actions">
              <Link className="text-link" to={`/accommodation/${room.slug}`}>
                View Details
              </Link>
              <Booking className="button purple small">Book Now</Booking>
            </div>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <div className="accommodation-editorial">
      <Photo id={gallery[0].id} alt={gallery[0].alt} />
      <div>
        <Eyebrow>YOUR PRIVATE RETREAT</Eyebrow>
        <h3>
          Space to settle in.
          <br />
          Time to slow down.
        </h3>
        <p>
          Find the stay that feels right for you. Our confirmed room collection,
          photographs and individual details will be shared here.
        </p>
        <p className="muted">
          Please enquire for room options, facilities and current rates.
        </p>
        <div className="actions">
          <Link className="text-link" to="/contact">
            Enquire about accommodation
          </Link>
          <Booking className="button purple small">Book Now</Booking>
        </div>
        <StockNote />
      </div>
    </div>
  );
}
function GalleryPreview() {
  return (
    <div className="gallery-preview">
      {gallery.slice(0, 3).map((g) => (
        <Link key={g.id} to="/gallery">
          <Photo id={g.id} alt={g.alt} />
          <span>{g.category}</span>
        </Link>
      ))}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <Photo
          id={gallery[0].id}
          alt="Illustrative luxury bedroom with warm lighting and layered linens"
          eager
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <Eyebrow>WELCOME TO AB GUESTHOUSE</Eyebrow>
          <h1>
            Experience Luxury.
            <br />
            Embrace Comfort.
            <br />
            <em>Feel at Home.</em>
          </h1>
          <p>
            Discover exceptional comfort, elegant accommodation and warm
            hospitality at AB Guesthouse. Your perfect destination for
            relaxation, comfort and memorable stays.
          </p>
          <div className="actions">
            <Link className="button gold" to="/accommodation">
              Explore Accommodation
            </Link>
            <Booking className="button outline-light" />
          </div>
        </div>
        <div className="hero-bottom">
          <span>COMFORT, BEAUTIFULLY CONSIDERED</span>
          <span>Illustrative stock photograph</span>
          <a href="#welcome" aria-label="Scroll to discover our welcome">
            SCROLL TO DISCOVER <span>⌄</span>
          </a>
        </div>
      </section>
      <div className="promise-bar">
        <span>
          <Flower2 />
          Thoughtful comfort
        </span>
        <span>
          <Diamond />
          Refined surroundings
        </span>
        <span>
          <Heart />
          Warm hospitality
        </span>
        <span>
          <Sun />
          Time to unwind
        </span>
      </div>
      <section id="welcome" className="section welcome">
        <div>
          <Eyebrow>A WARMER KIND OF WELCOME</Eyebrow>
          <h2>
            Welcome to
            <br />
            AB Guesthouse
          </h2>
          <p className="lead">
            A little elegance.
            <br />A lasting sense of belonging.
          </p>
          <p>
            We believe a memorable stay begins with feeling at ease. AB
            Guesthouse brings together a thoughtful approach to accommodation, a
            love of beautiful surroundings and the simple pleasure of a warm
            welcome.
          </p>
          <p>
            Whether you are making time for yourself or sharing a journey, our
            philosophy is the same: comfort should feel effortless, and
            hospitality should feel personal.
          </p>
          <Link className="text-link" to="/about">
            Discover our story
          </Link>
        </div>
        <div className="welcome-image">
          <Photo id={gallery[1].id} alt={gallery[1].alt} />
          <div className="image-stamp">
            <Flower2 />
            <span>
              THE ART OF
              <br />
              FEELING AT HOME
            </span>
          </div>
          <StockNote />
        </div>
      </section>
      <section className="section ivory">
        <div className="section-heading">
          <div>
            <Eyebrow>REST, IN YOUR OWN WAY</Eyebrow>
            <h2>A stay to make your own.</h2>
          </div>
          <Link className="text-link" to="/accommodation">
            Explore Accommodation
          </Link>
        </div>
        <RoomCards />
      </section>
      <section className="section values-section">
        <Eyebrow>THE AB GUESTHOUSE PHILOSOPHY</Eyebrow>
        <h2>It’s the way a place makes you feel.</h2>
        <div className="values-grid">
          {[
            [
              Flower2,
              "Luxury & comfort",
              "A thoughtful approach to the details that help you settle in.",
            ],
            [
              Diamond,
              "Considered elegance",
              "An appreciation for beautiful, welcoming surroundings.",
            ],
            [
              Heart,
              "Personal hospitality",
              "A commitment to making every guest feel valued.",
            ],
            [
              Sun,
              "A gentler pace",
              "An invitation to pause, reconnect and feel at home.",
            ],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Heart;
            return (
              <article key={String(title)}>
                <I />
                <h3>{String(title)}</h3>
                <p>{String(text)}</p>
              </article>
            );
          })}
        </div>
        <Link className="text-link" to="/facilities">
          Explore facilities & amenities
        </Link>
      </section>
      <section className="section gallery-home">
        <div className="section-heading">
          <div>
            <Eyebrow>BEAUTY IN THE DETAILS</Eyebrow>
            <h2>A glimpse of the inspiration.</h2>
          </div>
          <Link className="text-link" to="/gallery">
            Explore the Gallery
          </Link>
        </div>
        <GalleryPreview />
        <StockNote />
      </section>
      {testimonials.length > 0 && (
        <section className="section">
          <Eyebrow>GUEST REFLECTIONS</Eyebrow>
          <h2>Memories worth sharing.</h2>
          <div className="cards">
            {testimonials.map((t) => (
              <blockquote key={t.name}>
                {t.verifiedRating && (
                  <p aria-label={`${t.verifiedRating} out of 5 stars`}>
                    {"★".repeat(t.verifiedRating)}
                  </p>
                )}
                <p>“{t.text}”</p>
                <cite>{t.name}</cite>
              </blockquote>
            ))}
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}
function About() {
  return (
    <>
      <Title
        label="OUR PHILOSOPHY"
        title="Hospitality, from the heart."
        text="A welcoming place. A considered approach. A stay that feels personal."
      />
      <section className="section split">
        <Photo id={gallery[1].id} alt={gallery[1].alt} />
        <div>
          <Eyebrow>WELCOME TO AB GUESTHOUSE</Eyebrow>
          <h2>Where comfort meets a sense of belonging.</h2>
          <p>
            At AB Guesthouse, our purpose is simple: to create an elegant and
            welcoming accommodation experience. We believe quality lives in
            thoughtful details, attentive hospitality and the feeling that you
            can truly relax.
          </p>
          <p>
            Our commitment to guest satisfaction guides how we think about
            comfort, service and every moment of a stay.
          </p>
          <StockNote />
        </div>
      </section>
      <section className="section lavender">
        <div className="two-columns">
          <article>
            <Eyebrow>OUR MISSION</Eyebrow>
            <h2>A welcome to remember.</h2>
            <p>
              To provide a welcoming and elegant accommodation experience where
              every guest enjoys comfort, quality service and memorable
              hospitality.
            </p>
          </article>
          <article>
            <Eyebrow>OUR VISION</Eyebrow>
            <h2>A destination of choice.</h2>
            <p>
              To be recognised as a preferred accommodation destination known
              for exceptional comfort, elegance and outstanding hospitality.
            </p>
          </article>
        </div>
        <div className="value-words">
          <span>Warmth</span>
          <span>Care</span>
          <span>Quality</span>
          <span>Respect</span>
        </div>
      </section>
      <CTA />
    </>
  );
}
function Accommodation() {
  return (
    <>
      <Title
        label="ACCOMMODATION"
        title="Your own space to unwind."
        text="Elegant accommodation. Thoughtful comfort. A place to feel at home."
      />
      <section className="section">
        <RoomCards />
      </section>
      <section className="section lavender compact">
        <h2>A considered stay begins with a conversation.</h2>
        <p>
          Ask us about room choices, bed configurations, accessibility, guest
          capacity and the details that matter to you. Final availability and
          reservation terms are confirmed through MfaroBooking.
        </p>
        <Booking />
      </section>
      <CTA />
    </>
  );
}
function RoomDetail() {
  const { slug } = useParams();
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return <NotFound />;
  return (
    <>
      <Title label="ACCOMMODATION" title={room.name} text={room.description} />
      <section className="section">
        <div className="room-photos">
          {[room.image, ...room.images].map((src, i) => (
            <img
              src={src}
              key={i}
              alt={`${room.name}, view ${i + 1}`}
              loading={i ? "lazy" : "eager"}
            />
          ))}
        </div>
        <div className="two-columns">
          <div>
            <h2>A closer look.</h2>
            <ul className="specs">
              {[
                room.beds && `Beds: ${room.beds}`,
                room.capacity && `Maximum guests: ${room.capacity}`,
                room.size && `Room size: ${room.size}`,
                room.bathroom,
                room.entertainment,
                room.climate,
                room.complimentary,
                ...room.facilities,
              ]
                .filter(Boolean)
                .map((x) => (
                  <li key={String(x)}>
                    <Check size={18} />
                    {x}
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h2>Make it your stay.</h2>
            <p>
              Check current availability, prices and reservation terms on
              MfaroBooking.
            </p>
            <Booking>Book This Room</Booking>
          </div>
        </div>
      </section>
    </>
  );
}
function Facilities() {
  return (
    <>
      <Title
        label="FACILITIES & AMENITIES"
        title="The details of a comfortable stay."
        text="Discover the spaces and services that make time away feel effortless."
      />
      <section className="section">
        {facilities.length ? (
          <div className="cards">
            {facilities.map((f) => (
              <article className="content-card" key={f.name}>
                {f.image && <img src={f.image} alt={f.name} loading="lazy" />}
                <h2>{f.name}</h2>
                <p>{f.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="split">
            <Photo id={gallery[1].id} alt={gallery[1].alt} />
            <div>
              <Eyebrow>THOUGHTFUL BY NATURE</Eyebrow>
              <h2>Let us help you plan.</h2>
              <p>
                Our confirmed facilities and amenities will be published here.
                For specific requirements, please enquire before making a
                reservation.
              </p>
              <p>
                Ask about parking, connectivity, meals, accessibility and any
                services you need for your visit.
              </p>
              <Link className="button purple" to="/contact">
                Enquire about facilities
              </Link>
              <StockNote />
            </div>
          </div>
        )}
      </section>
      <CTA />
    </>
  );
}
function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const filtered = gallery.filter(
    (g) => filter === "All" || g.category === filter,
  );
  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
    else dialog.current?.close();
  }, [selected]);
  const move = (d: number) =>
    setSelected((i) =>
      i === null ? null : (i + d + filtered.length) % filtered.length,
    );
  return (
    <>
      <Title
        label="THE GALLERY"
        title="A feeling, in every frame."
        text="An editorial collection of the atmosphere that inspires us."
      />
      <section className="section gallery-page">
        <StockNote />
        <div className="filters" aria-label="Filter gallery">
          {[
            "All",
            ...galleryCategories.filter((c) =>
              gallery.some((g) => g.category === c),
            ),
          ].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setSelected(null);
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="masonry">
          {filtered.map((g, i) => (
            <button
              className="gallery-item"
              key={g.id}
              onClick={() => setSelected(i)}
              aria-label={`Enlarge ${g.alt}`}
            >
              <Photo id={g.id} alt={g.alt} />
              <span>
                {g.category}
                <small>VIEW PHOTOGRAPH</small>
              </span>
            </button>
          ))}
        </div>
        <dialog
          ref={dialog}
          className="lightbox"
          onCancel={() => setSelected(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          aria-label="Photograph viewer"
        >
          {selected !== null && filtered[selected] && (
            <>
              <button
                className="close"
                autoFocus
                onClick={() => setSelected(null)}
                aria-label="Close photograph"
              >
                <X />
              </button>
              <div className="lightbox-inner">
                <button
                  onClick={() => move(-1)}
                  aria-label="Previous photograph"
                >
                  <ChevronLeft />
                </button>
                <figure>
                  <Photo
                    id={filtered[selected].id}
                    alt={filtered[selected].alt}
                  />
                  <figcaption>
                    {filtered[selected].category} · Illustrative stock
                    photograph · {selected + 1} / {filtered.length}
                  </figcaption>
                </figure>
                <button onClick={() => move(1)} aria-label="Next photograph">
                  <ChevronRight />
                </button>
              </div>
            </>
          )}
        </dialog>
      </section>
      <CTA />
    </>
  );
}
function Experiences() {
  return (
    <>
      <Title
        label="EXPERIENCES"
        title="Make time for what matters."
        text="A slower morning. A change of scenery. A chance to reconnect."
      />
      <section className="section split">
        <Photo id={gallery[2].id} alt={gallery[2].alt} />
        <div>
          <Eyebrow>YOUR STAY, YOUR PACE</Eyebrow>
          <h2>Sometimes, the best plan is a little space.</h2>
          <p>
            Whether your visit is a personal escape, time together or a pause
            between work commitments, make room for the moments that matter to
            you.
          </p>
          <p>
            Talk to us about your plans and preferences. We’ll confirm which
            experiences and local recommendations are available for your stay.
          </p>
          <Link className="button purple" to="/contact">
            Plan your visit
          </Link>
          <StockNote />
        </div>
      </section>
      {experiences.length > 0 && (
        <section className="section cards">
          {experiences.map((e) => (
            <article className="content-card" key={e.name}>
              {e.image && <img src={e.image} alt={e.name} loading="lazy" />}
              <h2>{e.name}</h2>
              <p>{e.description}</p>
            </article>
          ))}
        </section>
      )}
      <CTA />
    </>
  );
}
function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const began = useRef(Date.now());
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.website || Date.now() - began.current < 2500) {
      setStatus("Please wait a moment and try again.");
      return;
    }
    if (!externalUrl(site.enquiryEndpoint)) {
      setStatus(
        "Your enquiry has not been sent. Online enquiries are not available yet. Please use a published contact method when one becomes available.",
      );
      return;
    }
    setBusy(true);
    setStatus("Sending your enquiry…");
    try {
      const res = await fetch(site.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus(
        "Your enquiry has been accepted by our enquiry service. Thank you for getting in touch.",
      );
      form.reset();
    } catch {
      setStatus(
        "Your enquiry could not be sent. Please try again later or use another published contact method.",
      );
    } finally {
      setBusy(false);
    }
  }
  const wa = whatsappUrl(site.whatsapp);
  return (
    <>
      <Title
        label="CONTACT US"
        title="Every stay begins with hello."
        text="Tell us what you have in mind. We look forward to helping you plan your visit."
      />
      <section className="section contact-layout">
        <div>
          <Eyebrow>LET’S CONNECT</Eyebrow>
          <h2>We’d love to hear from you.</h2>
          <p>
            For accommodation questions, special requirements or general
            enquiries, get in touch using our published details.
          </p>
          <div className="contact-details">
            {site.telephone && (
              <a href={`tel:${site.telephone}`}>
                <Phone />
                {site.telephone}
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`}>
                <Mail />
                {site.email}
              </a>
            )}
            {site.address && (
              <p>
                <MapPin />
                {site.address}
              </p>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                Chat on WhatsApp
              </a>
            )}
            {site.operatingHours && <p>{site.operatingHours}</p>}
            {!site.telephone && !site.email && !site.address && (
              <p className="notice">
                Our verified contact details and location will be published here
                soon.
              </p>
            )}
          </div>
          <h3>Looking to reserve?</h3>
          <p>Reservations are managed through MfaroBooking.</p>
          <Booking />
          {externalUrl(site.mapsEmbedUrl) && (
            <iframe
              title="AB Guesthouse location"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          )}
        </div>
        <form onSubmit={submit}>
          <h3>Send an enquiry</h3>
          <p>Have a question? Leave the details below.</p>
          {!site.enquiryEndpoint && (
            <p className="form-notice">
              Online sending is awaiting activation. This form will not deliver
              a message yet.
            </p>
          )}
          <label>
            Full Name
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <div className="form-row">
            <label>
              Email Address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
            <label>
              Phone Number <small>(optional)</small>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
              />
            </label>
          </div>
          <label>
            Subject
            <select name="subject" required>
              <option value="">Select a subject</option>
              <option>Accommodation enquiry</option>
              <option>Facilities & accessibility</option>
              <option>General enquiry</option>
              <option>Guest feedback</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={5}
            />
          </label>
          <div className="honeypot" aria-hidden="true">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="consent">
            <input type="checkbox" required />{" "}
            <span>
              I agree to the <Link to="/privacy">Privacy Policy</Link> and to
              being contacted about my enquiry.
            </span>
          </label>
          <button className="button purple" disabled={busy}>
            {busy ? "Sending…" : "Send Enquiry"}
          </button>
          <p role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </section>
    </>
  );
}
function BookingInfo() {
  return (
    <>
      <Title
        label="BOOK YOUR STAY"
        title="Your next stay starts here."
        text="AB Guesthouse reservations are managed by MfaroBooking."
      />
      <section className="section compact">
        <Flower2 size={40} />
        <h2>Online booking will be available soon.</h2>
        <p>
          Our official MfaroBooking link is awaiting confirmation. No
          reservation or payment has been made on this website.
        </p>
        <p>
          Once activated, booking buttons will take you directly to MfaroBooking
          for availability, rates and reservation terms.
        </p>
        <Link className="button purple" to="/contact">
          Contact Us
        </Link>
      </section>
    </>
  );
}
function Legal({ privacy = false }: { privacy?: boolean }) {
  return (
    <>
      <Title
        label="AB GUESTHOUSE"
        title={privacy ? "Privacy Policy" : "Terms & Conditions"}
        text="Clear information for a considered visit."
      />
      <article className="section legal">
        {privacy ? (
          <>
            <h2>Your information</h2>
            <p>
              The enquiry form asks for your name, email, optional phone number,
              subject and message so AB Guesthouse can respond. Please do not
              include payment details, identity documents or other sensitive
              information.
            </p>
            <h2>Enquiry processing</h2>
            <p>
              Online enquiry delivery is available only once an enquiry service
              is configured. This website displays the result of each
              submission. Form contents are not stored in your browser by this
              website.
            </p>
            <h2>External services</h2>
            <p>
              Reservations are handled by MfaroBooking under its own privacy
              terms. WhatsApp, social links and any embedded map are provided by
              external services. Temporary photographs load from Unsplash, which
              receives technical request information such as your IP address.
            </p>
            <h2>Cookies and analytics</h2>
            <p>
              This website does not currently use analytics or advertising
              cookies. If tracking is introduced, this notice and any required
              consent controls must be updated before activation.
            </p>
            <h2>Privacy requests</h2>
            <p>
              Use the verified contact details on our Contact page to request
              access, correction or deletion of enquiry information. Business
              contact details, the data controller and retention periods are
              awaiting confirmation before enquiry delivery is activated.
            </p>
          </>
        ) : (
          <>
            <h2>Website information</h2>
            <p>
              This website introduces AB Guesthouse. Confirm accommodation
              specifications, amenities, accessibility, location and services
              directly before booking. Temporary stock photographs are labelled
              and do not depict the property.
            </p>
            <h2>Reservations</h2>
            <p>
              Bookings, availability, prices, payments, cancellations and
              refunds are managed externally by MfaroBooking. The terms
              displayed during the reservation process apply. An enquiry through
              this website does not confirm a reservation.
            </p>
            <h2>Use of this website</h2>
            <p>
              Please use this website lawfully and do not send abusive content,
              unsolicited advertising or sensitive payment information through
              the enquiry form.
            </p>
            <h2>External links</h2>
            <p>
              External services operate under their own terms and policies.
              Review those terms before sharing information or making a payment.
            </p>
            <h2>Questions</h2>
            <p>
              Contact AB Guesthouse using the verified details on our Contact
              page for clarification before making arrangements.
            </p>
          </>
        )}
      </article>
    </>
  );
}
function NotFound() {
  return (
    <>
      <Title
        label="PAGE NOT FOUND"
        title="A little off the beaten path."
        text="The page you’re looking for could not be found."
      />
      <div className="section compact">
        <Link className="button purple" to="/">
          Return Home
        </Link>
      </div>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <Brand />
          <p>
            Comfort, elegance and warm hospitality.
            <br />A beautifully considered stay.
          </p>
          <Booking className="button gold small">Book Now</Booking>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.slice(1, 5).map(([url, label]) => (
            <Link key={url} to={url}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Your stay</h3>
          <Link to="/experiences">Experiences</Link>
          <Link to="/contact">Contact & enquiries</Link>
          <Link to="/booking">Booking information</Link>
        </div>
        <div>
          <h3>Keep in touch</h3>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.telephone && (
            <a href={`tel:${site.telephone}`}>{site.telephone}</a>
          )}
          {site.address && <p>{site.address}</p>}
          {site.social
            .filter((s) => externalUrl(s.url))
            .map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.name}
              </a>
            ))}
          {!site.email && !site.telephone && (
            <p>
              Verified contact details
              <br />
              coming soon.
            </p>
          )}
          <Link to="/contact">Make an enquiry</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} AB Guesthouse. All rights reserved.
        </span>
        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <button
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const label =
      nav.find((n) => n[0] === location.pathname)?.[1] ||
      (
        {
          "/privacy": "Privacy Policy",
          "/terms": "Terms & Conditions",
          "/booking": "Book Your Stay",
        } as Record<string, string>
      )[location.pathname] ||
      "Page Not Found";
    document.title = `${label === "Home" ? "A beautifully considered stay" : label} | AB Guesthouse`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        descriptions[location.pathname] ||
          "AB Guesthouse — comfort, elegance and warm hospitality.",
      );
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute(
        "content",
        descriptions[location.pathname] ||
          "AB Guesthouse — comfort, elegance and warm hospitality.",
      );
    if (site.siteUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.append(canonical);
      }
      canonical.setAttribute("href", site.siteUrl + location.pathname);
    }
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [location.pathname]);
  const wa = whatsappUrl(site.whatsapp);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/accommodation/:slug" element={<RoomDetail />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<BookingInfo />} />
          <Route path="/privacy" element={<Legal privacy />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {wa && (
        <a
          className="whatsapp"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp (opens in a new tab)"
        >
          <MessageCircle />
        </a>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
