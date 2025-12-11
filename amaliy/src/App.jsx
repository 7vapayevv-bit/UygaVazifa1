import { useState } from "react";
import "./App.css";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="container">
        
        <button className="darkBtn" onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>

        <h1 className="title">Modern Tech Blog</h1>

        <div className="cards">
          <div className="card">
            <h3>AI Trends 2025</h3>
            <p>Sun’iy intellekt kundalik hayotni keskin o‘zgartirib bormoqda.</p>
          </div>

          <div className="card">
            <h3>Frontend Evolution</h3>
            <p>React va JavaScript ekotizimida yangi kuchli imkoniyatlar paydo bo‘ldi.</p>
          </div>

          <div className="card">
            <h3>Cybersecurity</h3>
            <p>Ma’lumotlarni himoya qilish eng ustuvor texnologiyalardan biri.</p>
          </div>

          <div className="card">
            <h3>Cloud Services</h3>
            <p>Bulut texnologiyalari IT infratuzilmasini rivojlantirmoqda.</p>
          </div>
        </div>

        <footer>© 2025 Modern Tech Blog</footer>
      </div>
    </div>
  );
}

export default App;
