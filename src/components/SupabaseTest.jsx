
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

function SupabaseTest() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase
        .from("events")
        .select("id")
        .limit(1);

      if (error) {
        console.error("Supabase error:", error);
        setStatus("Connection failed: " + error.message);
      } else {
        setStatus("Connected to Supabase successfully!");
      }
    }

    testConnection();
  }, []);

  return (
    <div style={{
      position: "fixed",
      bottom: "15px",
      right: "15px",
      background: "#171727",
      color: "#fff",
      padding: "14px 20px",
      borderRadius: "10px",
      zIndex: 9999,
      fontSize: "13px",
      border: "1px solid #7656ff"
    }}>
      {status}
    </div>
  );
}

export default SupabaseTest;
