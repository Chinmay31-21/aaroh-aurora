import { useEffect } from "react";
import "@/App.css";

const TUTOR_URL = `${process.env.REACT_APP_BACKEND_URL}/api/`;

// The Aaroh tutor UI is the static app served by its own FastAPI backend under /api/.
function App() {
  useEffect(() => {
    window.location.replace(TUTOR_URL);
  }, []);
  return (
    <div className="App" style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#F8F2F9", color: "#2B1733", fontFamily: "system-ui, sans-serif" }}>
      <a data-testid="open-tutor-link" href={TUTOR_URL} style={{ color: "#873FC3", fontWeight: 600 }}>Opening Aaroh tutor…</a>
    </div>
  );
}

export default App;
