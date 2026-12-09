import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { X, Plus, Trash2, CheckCircle2, Sparkles, Loader2 } from "lucide-react";

export default function RegistrationModal({ isOpen, onClose, events, preselectedEventId }) {
  const [eventId, setEventId] = useState(preselectedEventId || (events[0]?.id ?? ""));
  const [registrationType, setRegistrationType] = useState("team");
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [collegeName, setCollegeName] = useState("Atharva University");
  const [department, setDepartment] = useState("");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [passData, setPassData] = useState(null);

  const selectedId = eventId || events[0]?.id || "";
  const chosenEvent = events.find((ev) => ev.id === selectedId) || events[0];
  const eventMode = (chosenEvent?.participation_mode || "team").toLowerCase();
  const minTeam = chosenEvent?.min_team_size || 1;
  const maxTeam = chosenEvent?.max_team_size || 4;

  // Sync preselected event when modal opens
  useEffect(() => {
    if (preselectedEventId) {
      setEventId(preselectedEventId);
    } else if (!eventId && events[0]?.id) {
      setEventId(events[0].id);
    }
  }, [preselectedEventId, events, eventId]);

  // Adjust registration type and minimum required member slots when event changes
  useEffect(() => {
    if (!chosenEvent) return;

    if (eventMode === "individual") {
      setRegistrationType("individual");
      setMembers([]);
    } else {
      setRegistrationType("team");
      const requiredAdditional = Math.max(0, minTeam - 1);
      setMembers((prev) => {
        if (prev.length >= requiredAdditional) return prev;
        const needed = requiredAdditional - prev.length;
        return [
          ...prev,
          ...Array.from({ length: needed }, () => ({ full_name: "", email: "", phone: "" })),
        ];
      });
    }
  }, [chosenEvent, eventMode, minTeam]);

  if (!isOpen) return null;

  const canAddMore = registrationType === "team" && members.length + 1 < maxTeam;

  const addMember = () => {
    if (canAddMore) {
      setMembers([...members, { full_name: "", email: "", phone: "" }]);
    }
  };

  const updateMember = (idx, field, value) => {
    const updated = [...members];
    updated[idx][field] = value;
    setMembers(updated);
  };

  const removeMember = (idx) => {
    if (members.length + 1 > minTeam) {
      setMembers(members.filter((_, i) => i !== idx));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const validMembers =
      registrationType === "team"
        ? members
            .filter((m) => m.full_name.trim() !== "" || m.email.trim() !== "")
            .map((m) => ({
              full_name: m.full_name.trim(),
              email: m.email.trim(),
              phone: m.phone.trim() || null,
            }))
        : [];

    const { data, error } = await supabase.rpc("submit_registration", {
      p_event_id: selectedId,
      p_full_name: leaderName,
      p_email: leaderEmail,
      p_phone: leaderPhone,
      p_college: department ? `${collegeName} (${department})` : collegeName,
      p_registration_type: registrationType,
      p_team_name: registrationType === "team" ? teamName : null,
      p_members: validMembers,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setPassData({
        code: data || "TECH27-CONFIRMED",
        eventName: chosenEvent?.name || chosenEvent?.title || "TECHITHON'27 EVENT",
        leaderName,
        teamName: registrationType === "team" ? teamName : "INDIVIDUAL ENTRY",
        collegeName,
      });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        {passData ? (
          <div className="cyber-pass">
            <div className="pass-header">
              <CheckCircle2 size={32} color="#9dffbb" />
              <span>REGISTRATION CONFIRMED</span>
            </div>
            <h3>TECHITHON'27 OFFICIAL PASS</h3>
            <div className="pass-code">{passData.code}</div>

            <div className="pass-details">
              <div>
                <label>EVENT</label>
                <p>{passData.eventName}</p>
              </div>
              <div>
                <label>TEAM / LEAD</label>
                <p>{passData.teamName} ({passData.leaderName})</p>
              </div>
              <div>
                <label>INSTITUTION</label>
                <p>{passData.collegeName}</p>
              </div>
              <div>
                <label>VENUE</label>
                <p>Atharva University, Malad (W), Mumbai</p>
              </div>
            </div>

            <button
              className="primary-btn"
              style={{ width: "100%", justifyContent: "center", border: "none", cursor: "pointer" }}
              onClick={() => {
                setPassData(null);
                onClose();
              }}
            >
              DONE & RETURN TO FEST <Sparkles size={16} />
            </button>
          </div>
        ) : (
          <>
            <span className="section-label">[ LIVE SUPABASE PORTAL ]</span>
            <h3 className="modal-title">
              CLAIM YOUR <span className="gradient-text">ARENA SLOT.</span>
            </h3>

            {errorMsg && <div className="form-error">{errorMsg}</div>}

            <form onSubmit={handleSubmit} className="reg-form">
              <div className="form-group">
                <label>SELECT EVENT / COMPETITION</label>
                <select
                  value={selectedId}
                  onChange={(e) => setEventId(e.target.value)}
                  required
                >
                  {events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.name || ev.title} — ({(ev.category || ev.type || "TECH").toUpperCase()} ·{" "}
                      {(ev.participation_mode || "team").toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>

              {eventMode === "both" && (
                <div className="form-group">
                  <label>PARTICIPATION TYPE</label>
                  <select
                    value={registrationType}
                    onChange={(e) => setRegistrationType(e.target.value)}
                  >
                    <option value="individual">Individual (Solo)</option>
                    <option value="team">Team (Up to {maxTeam} members)</option>
                  </select>
                </div>
              )}

              <div className={registrationType === "team" ? "form-row" : ""}>
                {registrationType === "team" && (
                  <div className="form-group">
                    <label>TEAM NAME *</label>
                    <input
                      type="text"
                      placeholder="e.g. ByteBuilders"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      required
                    />
                  </div>
                )}
                <div className="form-group">
                  <label>{registrationType === "team" ? "TEAM LEADER NAME *" : "FULL NAME *"}</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    placeholder="you@atharva.edu.in"
                    value={leaderEmail}
                    onChange={(e) => setLeaderEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>PHONE NUMBER *</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={leaderPhone}
                    onChange={(e) => setLeaderPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>COLLEGE / UNIVERSITY *</label>
                  <input
                    type="text"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>DEPARTMENT & YEAR</label>
                  <input
                    type="text"
                    placeholder="e.g. B.Tech CE - SY"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                  />
                </div>
              </div>

              {registrationType === "team" && maxTeam > 1 && (
                <div className="members-block">
                  <div className="members-header">
                    <span>
                      TEAM MEMBERS ({members.length + 1} / {maxTeam} · MIN {minTeam})
                    </span>
                    {canAddMore && (
                      <button type="button" onClick={addMember} className="add-member-btn">
                        <Plus size={14} /> ADD MEMBER
                      </button>
                    )}
                  </div>

                  {members.map((m, idx) => (
                    <div className="member-row" key={idx}>
                      <input
                        type="text"
                        placeholder={`Member ${idx + 2} Full Name *`}
                        value={m.full_name}
                        onChange={(e) => updateMember(idx, "full_name", e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        placeholder="Member Email *"
                        value={m.email}
                        onChange={(e) => updateMember(idx, "email", e.target.value)}
                        required
                      />
                      {members.length + 1 > minTeam ? (
                        <button
                          type="button"
                          onClick={() => removeMember(idx)}
                          className="remove-btn"
                          aria-label="Remove member"
                        >
                          <Trash2 size={15} />
                        </button>
                      ) : (
                        <div style={{ width: 35 }} />
                      )}
                    </div>
                  ))}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="primary-btn"
                style={{ width: "100%", justifyContent: "center", border: "none", cursor: "pointer", marginTop: 10 }}
              >
                {loading ? (
                  <>
                    TRANSMITTING TO SUPABASE <Loader2 size={16} className="spin" />
                  </>
                ) : (
                  "CONFIRM REGISTRATION & GENERATE PASS"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}