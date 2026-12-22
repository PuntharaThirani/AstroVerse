
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

function SupabaseTest() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    const testConnection = async () => {
      const { error } = await supabase
        .from("connection_test")
        .select("*")
        .limit(1);

      if (error && error.code === "42P01") {
        setStatus("Connected! Table not created yet.");
      } else if (error) {
        setStatus(`Connection error: ${error.message}`);
      } else {
        setStatus("Supabase connected successfully!");
      }
    };

    testConnection();
  }, []);

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h2>AstroVerse - Supabase Test</h2>
      <p>{status}</p>
    </div>
  );
}

export default SupabaseTest;
