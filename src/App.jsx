
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Zap,
  Orbit,
  Code2,
  Cpu,
  Gamepad2,
} from "lucide-react";
import "./App.css";

const events = [
  {
    number: "01",
    name: "CODE STORM",
    type: "CODING",
    description: "Think fast. Write smarter. Build solutions.",
    icon: Code2,
  },
  {
    number: "02",
    name: "ROBOT RUSH",
    type: "ROBOTICS",
    description: "Bring intelligent machines to life.",
    icon: Cpu,
  },
  {
    number: "03",
    name: "GAMEVERSE",
    type: "GAMING",
    description: "Enter the arena. Challenge your limits.",
    icon: Gamepad2,
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="brand">
        <span className="brand-icon"><Orbit size={21} /></span>
        TECHITHON<span className="brand-year">'27</span>
      </a>

      <div className="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#events">EVENTS</a>
        <a href="#experience">EXPERIENCE</a>
      </div>

      <a href="#register" className="nav-register">
        REGISTER <ArrowUpRight size={16} />
      </a>

      <button className="mobile-menu" aria-label="Menu">
        <Menu />
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid" />

      <div className="hero-glow" />

      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="live-dot" />
          ATHARVA UNIVERSITY PRESENTS
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          THINK
          <br />
          <span className="outline-text">BEYOND</span>
          <br />
          <span className="gradient-text">LIMITS.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Where technology meets imagination.
          A playground for creators, innovators
          and the next generation of thinkers.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <a href="#register" className="primary-btn">
            EXPLORE THE FEST <ArrowUpRight size={18} />
          </a>

          <a href="#events" className="secondary-btn">
            DISCOVER EVENTS
          </a>
        </motion.div>
      </div>

      <motion.div
        className="orbital-art"
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="core">
          <Zap size={55} strokeWidth={1.2} />
        </div>
        <span className="orbit-dot dot-one" />
        <span className="orbit-dot dot-two" />
      </motion.div>

      <div className="hero-bottom">
        <span>01 / INNOVATION</span>
        <span>BUILD THE UNIMAGINED.</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-label">[ 01 — THE VISION ]</div>

      <div className="about-content">
        <h2>
          NOT JUST AN EVENT.
          <br />
          <span className="gradient-text">A NEW PERSPECTIVE.</span>
        </h2>

        <p>
          TECHITHON'27 is envisioned as a celebration of technology,
          creativity and innovation. A space where ideas become
          experiments, experiments become possibilities, and
          possibilities become reality.
        </p>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section className="events section" id="events">
      <div className="section-label">[ 02 — EXPLORE THE POSSIBILITIES ]</div>

      <div className="events-heading">
        <h2>ENTER THE <span className="gradient-text">ARENA.</span></h2>
        <span>THE NEXT CHALLENGE AWAITS.</span>
      </div>

      <div className="event-grid">
        {events.map((event) => {
          const Icon = event.icon;

          return (
            <motion.article
              className="event-card"
              key={event.number}
              whileHover={{ y: -8 }}
            >
              <div className="event-top">
                <span>/{event.number}</span>
                <Icon size={26} />
              </div>

              <span className="event-type">{event.type}</span>
              <h3>{event.name}</h3>
              <p>{event.description}</p>

              <a href="#register" className="event-link">
                EXPLORE <ArrowUpRight size={17} />
              </a>
            </motion.article>
          );
        })}
      </div>

      <p className="disclaimer">
        Illustrative event concepts — official event list to be updated.
      </p>
    </section>
  );
}

function Register() {
  return (
    <section className="register-section" id="register">
      <div className="register-glow" />
      <span className="section-label">[ 03 — YOUR MOVE ]</span>

      <h2>
        YOUR IDEA.
        <br />
        YOUR MOMENT.
        <br />
        <span className="gradient-text">YOUR STAGE.</span>
      </h2>

      <a href="mailto:techithon@example.com" className="primary-btn">
        REGISTRATION OPENING SOON <ArrowUpRight size={18} />
      </a>

      <p>Official registration details coming soon.</p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#" className="brand">
        <Orbit size={20} /> TECHITHON<span className="brand-year">'27</span>
      </a>
      <span>ATHARVA UNIVERSITY · MUMBAI</span>
      <span>BUILD THE UNIMAGINED. © 2027</span>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Events />
        <Register />
      </main>
      <Footer />
    </>
  );
}

export default App;
