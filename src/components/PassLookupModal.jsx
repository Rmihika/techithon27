import { useState } from "react";
import { supabase } from "../lib/supabase";
import { X, Search, ShieldCheck, AlertCircle, Loader2 } from "lucide-react";

export default function PassLookupModal({ isOpen, onClose }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  if (!isOpen) return null;

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setNotFound(false);
    setResult(null);

    const { data, error } = await supabase.rpc("verify_pass", {
      p_code: code.trim(),
    });

    setLoading(false);

    if (error || !data?.found) {
      setNotFound(true);
    } else {
      setResult(data);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <span className="section-label">[ GATEWAY VERIFICATION ]</span>
        <h3 className="modal-title">
          VERIFY YOUR <span className="gradient-text">FEST PASS.</span>
        </h3>

        <form onSubmit={handleLookup} className="reg-form">
          <div className="form-group">
            <label>ENTER PASS CODE (E.G. TECH27-A1B2C3)</label>
            <div style={{ display: "flex", gap: "10px" }}>
              <input
                type="text"
                placeholder="TECH27-XXXXXX"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                style={{ flex: 1, fontFamily: "'DM Mono', monospace", letterSpacing: "1px" }}
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="primary-btn"
                style={{ border: "none", cursor: "pointer", padding: "0 20px" }}
              >
                {loading ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
              </button>
            </div>
          </div>
        </form>

        {notFound && (
          <div className="form-error" style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 8 }}>
            <AlertCircle size={16} /> No registration found for "{code}". Check the code and try again.
          </div>
        )}

        {result && (
          <div className="cyber-pass" style={{ marginTop: 22 }}>
            <div className="pass-header">
              <ShieldCheck size={24} color="#9dffbb" />
              <span>STATUS: {result.status}</span>
            </div>
            <div className="pass-code">{result.registration_code}</div>
            <div className="pass-details">
              <div>
                <label>EVENT</label>
                <p>{result.event_name} ({result.category})</p>
              </div>
              <div>
                <label>PARTICIPANT / TEAM</label>
                <p>{result.team_name} · {result.full_name}</p>
              </div>
              <div>
                <label>MODE</label>
                <p>{result.registration_type}</p>
              </div>
              <div>
                <label>COLLEGE</label>
                <p>{result.college}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}