const orderUrl = "https://webmenu.edgeservpos.com/ranimahal";

const dishes = [
  {
    name: "Chicken Tikka Masala",
    description:
      "Tandoor-roasted chicken in a velvety tomato cream sauce with ginger, garlic, and sweet peppers.",
    price: "$19.95",
    image: "/images/dish-3139.jpg",
  },
  {
    name: "Tandoori Medley",
    description:
      "A generous selection of lamb tikka, chicken kabab, shrimp, seek kabab, and tandoori chicken.",
    price: "$27.95",
    image: "/images/dish-3102.jpg",
  },
  {
    name: "Garlic Naan",
    description:
      "Hand-stretched, garlic-filled naan baked until blistered in our traditional clay oven.",
    price: "$5.20",
    image: "/images/dish-3157.jpg",
  },
];

const reviews = [
  {
    quote:
      "The food was authentic and delicious. The service was outstanding.",
    byline: "RoadTripper5 · Tripadvisor",
  },
  {
    quote:
      "Good Indian food and friendly service. Has been that way for over eighteen years.",
    byline: "Harold K. · Tripadvisor",
  },
  {
    quote:
      "My favorite place in Mamaroneck. Best Indian food I have ever had.",
    byline: "Amy H. · Tripadvisor",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Rani Mahal home">
          <span className="brand-mark"><i>RM</i></span>
          <span>
            <b>Rani Mahal</b>
            <small>Fine Indian Cuisine</small>
          </span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#story">Our Story</a>
          <a href="#menu">Menu</a>
          <a href="#catering">Catering</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </nav>

        <a className="button button-gold header-cta" href={orderUrl}>
          Order Online
        </a>
      </header>

      <section className="hero" id="top">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/dish-3102.jpg"
        >
          <source src="/media/rani-mahal-intro.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Mamaroneck, New York · Since 2004</p>
          <h1>
            Indian cuisine,
            <br />
            <em>beautifully composed.</em>
          </h1>
          <p className="hero-copy">
            Time-honored recipes, fresh ingredients, and the warmth of genuine
            hospitality—served in the heart of Westchester.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href={orderUrl}>
              Order for Pickup <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href="#menu">
              Explore the Menu
            </a>
          </div>
        </div>
        <div className="hero-meta">
          <span>Open daily for lunch &amp; dinner</span>
          <a href="tel:+19148359066">(914) 835-9066</a>
        </div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to our story">
          <span>Discover</span>
          <i aria-hidden="true">↓</i>
        </a>
      </section>

      <section className="story section" id="story">
        <div className="story-image-wrap">
          <img
            src="/images/dish-3168.jpg"
            alt="A vibrant tandoori presentation at Rani Mahal"
          />
          <div className="story-note">
            <strong>20+</strong>
            <span>years in Mamaroneck</span>
          </div>
        </div>
        <div className="story-copy">
          <p className="kicker">A table worth gathering around</p>
          <h2>Tradition, served with a generous spirit.</h2>
          <p className="lead">
            At Rani Mahal, every meal begins with carefully selected ingredients
            and a deep respect for India&apos;s regional cooking traditions.
          </p>
          <p>
            From dishes slowly finished in the tandoor to fragrant curries,
            saffron-laced biryanis, and a generous vegetarian selection, our
            menu is made to welcome every appetite. Choose your preferred heat:
            mild, medium, or boldly spicy.
          </p>
          <a className="text-link" href="#menu">
            Discover our favorites <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="menu-section section-dark" id="menu">
        <div className="section-heading">
          <div>
            <p className="kicker">From our kitchen</p>
            <h2>Signatures of Rani Mahal</h2>
          </div>
          <a
            className="text-link light"
            href="https://www.ranimahalny.com/dinner-menu.htm"
          >
            View the full menu <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="dish-grid">
          {dishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-image">
                <img src={dish.image} alt={dish.name} />
                <span>{dish.price}</span>
              </div>
              <p className="dish-label">House favorite</p>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
            </article>
          ))}
        </div>
        <p className="menu-note">
          Entrées are served with aromatic basmati rice. Please tell our team
          about any allergies when ordering.
        </p>
      </section>

      <section className="gallery section" id="gallery">
        <div className="section-heading on-light">
          <div>
            <p className="kicker">A feast for the senses</p>
            <h2>Color. Spice. Craft.</h2>
          </div>
          <p>
            From the first crackle of the tandoor to the last warm piece of
            naan, every plate is made for sharing.
          </p>
        </div>
        <div className="mosaic">
          <figure className="mosaic-tall">
            <img src="/images/dish-3003.jpg" alt="A richly spiced dish with fresh herbs" />
          </figure>
          <figure>
            <img src="/images/dish-3172.jpg" alt="Golden samosas served fresh" />
          </figure>
          <figure>
            <img src="/images/dish-3221.jpg" alt="A colorful vegetarian specialty" />
          </figure>
          <figure className="mosaic-wide">
            <img src="/images/dish-3201.jpg" alt="The dining room at Rani Mahal" />
          </figure>
        </div>
      </section>

      <section className="reviews section-dark">
        <div className="review-summary">
          <p className="kicker">Guest notes</p>
          <div className="rating-line">
            <strong>4.6</strong>
            <span className="stars" aria-label="4.6 out of 5 stars">
              ★★★★★
            </span>
          </div>
          <p>750+ Google reviews</p>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <blockquote key={review.byline}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <p>{review.quote}</p>
              <cite>{review.byline}</cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="catering section" id="catering">
        <div className="catering-copy">
          <p className="kicker">Catering for every occasion</p>
          <h2>Bring Rani Mahal to your table.</h2>
          <p>
            From intimate gatherings to milestone celebrations and corporate
            events, choose flexible trays of appetizers, tandoori favorites,
            curries, breads, rice dishes, and desserts.
          </p>
          <div className="catering-actions">
            <a className="button button-dark" href="tel:+19148359066">
              Plan your event
            </a>
            <a
              className="text-link"
              href="https://www.ranimahalny.com/catering.htm"
            >
              Catering menu <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <img
          src="/images/dish-3102.jpg"
          alt="A generous tandoori platter for sharing"
        />
      </section>

      <section className="visit section-dark" id="visit">
        <div className="visit-heading">
          <p className="kicker">Come dine with us</p>
          <h2>Your table is waiting.</h2>
        </div>
        <div className="visit-grid">
          <div>
            <span className="visit-number">01</span>
            <h3>Find us</h3>
            <p>
              327 Mamaroneck Ave.
              <br />
              320–322 Phillips Park Rd.
              <br />
              Mamaroneck, NY 10543
            </p>
            <a
              className="text-link light"
              href="https://maps.google.com/?q=Rani+Mahal+Mamaroneck+NY"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            <span className="visit-number">02</span>
            <h3>Hours</h3>
            <p>
              Lunch daily
              <br />
              11:30am–2:30pm
            </p>
            <p>
              Dinner daily
              <br />
              5:00pm–9:00pm
            </p>
          </div>
          <div>
            <span className="visit-number">03</span>
            <h3>Contact</h3>
            <p>
              <a href="tel:+19148359066">(914) 835-9066</a>
              <br />
              <a href={orderUrl}>Order online</a>
            </p>
            <a
              className="text-link light"
              href="https://ranimahalny.instagift.com/"
            >
              Send a gift card <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark"><i>RM</i></span>
          <span>
            <b>Rani Mahal</b>
            <small>Fine Indian Cuisine</small>
          </span>
        </a>
        <p>Indian cooking, warm hospitality, and generous tables in Mamaroneck.</p>
        <div className="footer-links">
          <a href="#menu">Menu</a>
          <a href="#catering">Catering</a>
          <a href="#visit">Contact</a>
        </div>
        <small>© {new Date().getFullYear()} Rani Mahal. All rights reserved.</small>
      </footer>
    </main>
  );
}
