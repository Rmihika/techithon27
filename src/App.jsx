import ScheduleSection from "./components/ScheduleSection";
import PassLookupModal from "./components/PassLookupModal";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Menu,
  X,
  Zap,
  Orbit,
  Code2,
  Cpu,
  Gamepad2,
  Shield,
  Sparkles,
  Award,
  MapPin,
  Calendar,
} from "lucide-react";
import { supabase } from "./lib/supabase";
import CyberGame from "./components/CyberGame";
import RegistrationModal from "./components/RegistrationModal";
import "./App.css";

const fallbackEvents = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    name: "CODE STORM",
    category: "CODING",
    description: "6-hour algorithmic sprint and full-stack build challenge. Think fast, write smarter.",
    participation_mode: "TEAM",
    min_team_size: 1,
    max_team_size: 3,
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    name: "ROBO RUSH",
    category: "ROBOTICS",
    description: "Bring intelligent machines to life in an obstacle-heavy kinetic arena.",
    participation_mode: "TEAM",
    min_team_size: 2,
    max_team_size: 4,
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    name: "GAMEVERSE",
    category: "GAMING",
    description: "Enter the tactical esports arena. High-stakes brackets with live shoutcasting.",
    participation_mode: "TEAM",
    min_team_size: 1,
    max_team_size: 5,
  },
];

const iconMap = {
  CODING: Code2,
  ROBOTICS: Cpu,
  GAMING: Gamepad2,
  SECURITY: Shield,
  "AI / ML": Sparkles,
};

function App() {
  const [events, setEvents] = useState(fallbackEvents);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [dbConnected, setDbConnected] = useState(false);
  const [lookupOpen, setLookupOpen] = useState(false);

  useEffect(() => {
    async function loadEvents() {
      const { data, error } = await supabase.from("events").select("*");
      if (!error && data && data.length > 0) {
        setEvents(data);
        setDbConnected(true);
      }
    }
    loadEvents();
  }, []);

  const openRegistration = (eventId = null) => {
    setSelectedEventId(eventId);
    setModalOpen(true);
  };

  const categories = ["ALL", ...new Set(events.map((e) => (e.category || e.type || "TECH").toUpperCase()))];

  const filteredEvents =
    activeFilter === "ALL"
      ? events
      : events.filter((e) => (e.category || e.type || "").toUpperCase() === activeFilter);

  return (
    <>
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon"><Orbit size={21} /></span>
          TECHITHON<span className="brand-year">'27</span>
        </a>

        <div className={`nav-links ${mobileNavOpen ? "open" : ""}`}>
          <a href="#about" onClick={() => setMobileNavOpen(false)}>ATHARVA</a>
          <a href="#events" onClick={() => setMobileNavOpen(false)}>EVENTS</a>
          <a href="#experience" onClick={() => setMobileNavOpen(false)}>PLAY & HACK</a>
        </div>

        <button
          onClick={() => openRegistration()}
          className="nav-register"
          style={{ background: "transparent", cursor: "pointer" }}
        >
          REGISTER NOW <ArrowUpRight size={16} />
        </button>

        <button
          className="mobile-menu"
          aria-label="Menu"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
        >
          {mobileNavOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        {/* HERO SECTION */}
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
              ATHARVA UNIVERSITY PRESENTS · 50TH PROJECT FRIDAY EDITION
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
              Atharva University's flagship annual tech festival. Where raw code,
              autonomous robotics, and creative engineering collide in Mumbai.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button
                onClick={() => openRegistration()}
                className="primary-btn"
                style={{ border: "none", cursor: "pointer" }}
              >
                REGISTER FOR FEST <ArrowUpRight size={18} />
              </button>

              <a href="#events" className="secondary-btn">
                EXPLORE {events.length} COMPETITIONS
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
            <span>01 / ATHARVA UNIVERSITY · MALAD, MUMBAI</span>
            <span>{dbConnected ? "● LIVE SUPABASE SYNC ACTIVE" : "BUILD THE UNIMAGINED."}</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT & ATHARVA PROMOTION SECTION */}
        <section className="about section" id="about">
          <div className="section-label">[ 01 — ATHARVA UNIVERSITY × TECHITHON'27 ]</div>

          <div className="about-content">
            <h2>
              CRAFTED AT ATHARVA.
              <br />
              <span className="gradient-text">BUILT FOR TOMORROW.</span>
            </h2>

            <p>
              Hosted at Atharva University, Mumbai, TECHITHON'27 brings together
              student developers, hardware builders, and digital artists across
              Maharashtra. Born from our milestone 50th Project Friday culture of
              hands-on building, this festival turns campus labs into high-energy
              innovation arenas.
            </p>

            <div className="stats-strip">
              <div className="stat-item">
                <strong>₹1,00,000+</strong>
                <span>TOTAL PRIZE POOL</span>
              </div>
              <div className="stat-item">
                <strong>2,500+</strong>
                <span>STUDENT INNOVATORS</span>
              </div>
              <div className="stat-item">
                <strong>50TH</strong>
                <span>PROJECT FRIDAY MILESTONE</span>
              </div>
            </div>
          </div>
        </section>

        {/* EVENTS & COMPETITIONS SECTION */}
        <section className="events section" id="events">
          <div className="section-label">[ 02 — TECHNICAL EVENTS & COMPETITIONS ]</div>

          <div className="events-heading">
            <h2>
              ENTER THE <span className="gradient-text">ARENA.</span>
            </h2>

            <div className="filter-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <ScheduleSection/>

          <div className="event-grid">
            {filteredEvents.map((event, idx) => {
              const cat = (event.category || event.type || "CODING").toUpperCase();
              const Icon = iconMap[cat] || Code2;

              return (
                <motion.article
                  className="event-card"
                  key={event.id || idx}
                  whileHover={{ y: -8 }}
                  layout
                >
                  <div className="event-top">
                    <span>/0{idx + 1}</span>
                    <Icon size={26} />
                  </div>

                  <span className="event-type">{cat}</span>
                  <h3>{event.title || event.name}</h3>
                  <p>{event.description}</p>

                  <div className="event-meta">
                    <span>
                      <Award size={14} /> {event.participation_mode || "TEAM"}
                    </span>
                    <span>
                      TEAM: {event.min_team_size || 1}–{event.max_team_size || 4}
                    </span>
                  </div>

                  <button
                    onClick={() => openRegistration(event.id)}
                    className="event-link"
                    style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                  >
                    REGISTER TEAM <ArrowUpRight size={17} />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE GAME SECTION */}
        <CyberGame />

        {/* FINAL CALL TO ACTION */}
        <section className="register-section" id="register">
          <div className="register-glow" />
          <span className="section-label">[ 04 — YOUR MOVE ]</span>

          <h2>
            YOUR IDEA.
            <br />
            YOUR MOMENT.
            <br />
            <span className="gradient-text">YOUR STAGE.</span>
          </h2>

          <button
            onClick={() => openRegistration()}
            className="primary-btn"
            style={{ border: "none", cursor: "pointer" }}
          >
            LAUNCH REGISTRATION PORTAL <ArrowUpRight size={18} />
          </button>

          <p>
            <MapPin size={13} style={{ display: "inline", verticalAlign: "middle" }} /> Atharva Educational Complex, Malad West, Mumbai ·{" "}
            <Calendar size={13} style={{ display: "inline", verticalAlign: "middle" }} /> Registrations Live Now
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand">
          <Orbit size={20} /> TECHITHON<span className="brand-year">'27</span>
        </a>
        <span>ATHARVA UNIVERSITY · MUMBAI</span>
        <span>BUILD THE UNIMAGINED. © 2027</span>
      </footer>

      <RegistrationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        events={events}
        preselectedEventId={selectedEventId}
      />
      <PassLookupModal isOpen={lookupOpen} onClose={() => setLookupOpen(false)} />
    </>
  );
}

export default App;