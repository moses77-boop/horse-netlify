import { useEffect, useState } from "react";
import useTheme from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";
import "./styles/layout.css";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/horses/random")
      .then((res) => {
        if (!res.ok)
          throw new Error(`Request failed with status ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
    <header className="topbar">
      <span className="brand">Horse API</span>
      <ThemeToggle theme={theme} onToggle={toggleTheme}/>
    </header>
    <main>
      <h1>Horse API</h1>
      <p>A free JSON API of horses and horse breeds.</p>
      {error && <p>Something went wrong: {error}</p>}
      {!data && !error && <p>Loading...</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </main>
    </>
    
  );
}
