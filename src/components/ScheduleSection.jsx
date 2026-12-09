import { useState, useEffect } from "react";
import { Clock, MapPin } from "lucide-react";

const scheduleData = {
  DAY1: [
    { time: "09:30 AM", title: "INAUGURATION & 50TH PROJECT FRIDAY SHOWCASE", venue: "Atharva Main Auditorium", tag: "KEYNOTE" },
    { time: "11:00 AM", title: "CODE STORM — 6-HOUR HACKATHON KICKOFF", venue: "Tech Lab Block B", tag: "CODING" },
    { time: "01:30 PM", title: "ROBO RUSH — QUALIFIERS & ARENA TRIALS", venue: "Atharva Quadrangle", tag: "ROBOTICS" },
    { time: "04:00 PM", title: "UI/UX SPRINT & DESIGN CRITIQUE", venue: "Innovation Studio", tag: "DESIGN" },
  ],
  DAY2: [
    { time: "10:00 AM", title: "AI NEXUS — AUTONOMOUS AGENT BUILD", venue: "AI & Cloud Lab 402", tag: "AI / ML" },
    { time: "12:00 PM", title: "GAMEVERSE — GRAND FINALS SHOUTCAST", venue: "E-Sports Arena", tag: "GAMING" },
    { time: "02:30 PM", title: "CYBER SIEGE — LIVE CTF BREACH", venue: "Security Lab 201", tag: "SECURITY" },
    { time: "05:30 PM", title: "CLOSING CEREMONY & PRIZE DISTRIBUTION", venue: "Atharva Main Auditorium", tag: "FINALE" },
  ],
};

export default function ScheduleSection() {
  const [day, setDay] = useState("DAY1");
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const target = new Date("2027-02-14T09:30:00+05:30").getTime();
    const timer = setInterval(() => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / 1000 / 60) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section" id="schedule" style={{ background: "#090912" }}>
      <div className="section-label">[ 02.5 — CHRONOLOGY & COUNTDOWN ]</div>

      <div className="events-heading">
        <h2>
          FEST <span className="gradient-text">TIMELINE.</span>
        </h2>

        <div className="countdown-bar">
          <div><strong>{String(timeLeft.days).padStart(2, "0")}</strong><span>DAYS</span></div>
          <div><strong>{String(timeLeft.hours).padStart(2, "0")}</strong><span>HRS</span></div>
          <div><strong>{String(timeLeft.mins).padStart(2, "0")}</strong><span>MIN</span></div>
          <div><strong>{String(timeLeft.secs).padStart(2, "0")}</strong><span>SEC</span></div>
        </div>
      </div>

      <div className="filter-tabs" style={{ marginBottom: 30 }}>
        <button
          className={`filter-btn ${day === "DAY1" ? "active" : ""}`}
          onClick={() => setDay("DAY1")}
        >
          DAY 01 · FEB 14, 2027
        </button>
        <button
          className={`filter-btn ${day === "DAY2" ? "active" : ""}`}
          onClick={() => setDay("DAY2")}
        >
          DAY 02 · FEB 15, 2027
        </button>
      </div>

      <div className="timeline-list">
        {scheduleData[day].map((item, i) => (
          <div className="timeline-row" key={i}>
            <div className="timeline-time">
              <Clock size={14} /> {item.time}
            </div>
            <div className="timeline-info">
              <span className="event-type">{item.tag}</span>
              <h4>{item.title}</h4>
            </div>
            <div className="timeline-venue">
              <MapPin size={14} /> {item.venue}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}