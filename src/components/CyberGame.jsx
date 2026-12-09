import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Play, RotateCcw, Trophy } from "lucide-react";

const GRID_SIZE = 9;

export default function CyberGame() {
  const [sequence, setSequence] = useState([]);
  const [playerSeq, setPlayerSeq] = useState([]);
  const [activeTile, setActiveTile] = useState(null);
  const [status, setStatus] = useState("IDLE"); // IDLE | SHOWING | PLAYING | OVER
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem("tech27_hs") || 0));

  const startGame = () => {
    setScore(0);
    setPlayerSeq([]);
    const first = Math.floor(Math.random() * GRID_SIZE);
    setSequence([first]);
    setStatus("SHOWING");
  };

  useEffect(() => {
    if (status !== "SHOWING") return;
    let i = 0;
    const interval = setInterval(() => {
      setActiveTile(sequence[i]);
      setTimeout(() => setActiveTile(null), 350);
      i++;
      if (i >= sequence.length) {
        clearInterval(interval);
        setTimeout(() => {
          setStatus("PLAYING");
          setPlayerSeq([]);
        }, 400);
      }
    }, 650);
    return () => clearInterval(interval);
  }, [status, sequence]);

  const handleTileClick = (index) => {
    if (status !== "PLAYING") return;

    setActiveTile(index);
    setTimeout(() => setActiveTile(null), 180);

    const nextPlayerSeq = [...playerSeq, index];
    setPlayerSeq(nextPlayerSeq);

    const currentStep = nextPlayerSeq.length - 1;
    if (nextPlayerSeq[currentStep] !== sequence[currentStep]) {
      setStatus("OVER");
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem("tech27_hs", String(score));
      }
      return;
    }

    if (nextPlayerSeq.length === sequence.length) {
      const nextScore = score + 100;
      setScore(nextScore);
      setTimeout(() => {
        setSequence([...sequence, Math.floor(Math.random() * GRID_SIZE)]);
        setStatus("SHOWING");
      }, 500);
    }
  };

  return (
    <section className="section experience-section" id="experience">
      <div className="section-label">[ 03 — INTERACTIVE ZONE ]</div>
      <div className="events-heading">
        <h2>
          NEURAL <span className="gradient-text">OVERRIDE.</span>
        </h2>
        <span>BREACH THE ATHARVA MAINFRAME · WIN BRAGGING RIGHTS</span>
      </div>

      <div className="game-wrapper">
        <div className="game-info">
          <div className="game-badge">
            <Terminal size={16} /> MINI-GAME // MEMORY MATRIX
          </div>
          <h3>Test Your Synaptic Speed</h3>
          <p>
            Watch the security nodes light up in sequence, then replicate the
            pattern to bypass each firewall layer.
          </p>

          <div className="game-stats">
            <div className="stat-box">
              <span>CURRENT SCORE</span>
              <strong>{score}</strong>
            </div>
            <div className="stat-box">
              <span>HIGH SCORE</span>
              <strong>
                <Trophy size={16} style={{ color: "#9dffbb", marginRight: 6 }} />
                {highScore}
              </strong>
            </div>
          </div>

          {status === "IDLE" || status === "OVER" ? (
            <button onClick={startGame} className="primary-btn" style={{ border: "none", cursor: "pointer" }}>
              {status === "OVER" ? (
                <>
                  SYSTEM LOCKED — RETRY <RotateCcw size={16} />
                </>
              ) : (
                <>
                  INITIALIZE HACK <Play size={16} />
                </>
              )}
            </button>
          ) : (
            <div className="game-status-pill">
              {status === "SHOWING" ? "OBSERVING PATTERN..." : "YOUR TURN — REPEAT SEQUENCE"}
            </div>
          )}
        </div>

        <div className="matrix-grid">
          {Array.from({ length: GRID_SIZE }).map((_, idx) => (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleTileClick(idx)}
              className={`matrix-tile ${activeTile === idx ? "active" : ""} ${
                status === "OVER" ? "error" : ""
              }`}
            >
              <span>0{idx + 1}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}