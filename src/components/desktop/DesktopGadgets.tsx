"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { useWindowStore } from "@/store/useWindowStore";

interface WeatherData {
  city: string;
  temp: number;
  min: number;
  max: number;
  condition: string;
  icon: "sun" | "partly" | "cloud" | "rain" | "storm";
  isDay: boolean;
}

interface GitHubActivityData {
  username: string;
  publicRepos: number;
  recentEvents: number;
  activityPercent: number;
  lastRepo: string;
  heatmap: number[];
}

function AnalogClockGadget() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = now ? now.getHours() % 12 : 10;
  const minutes = now ? now.getMinutes() : 10;
  const seconds = now ? now.getSeconds() : 30;

  const hourAngle = hours * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const secondAngle = seconds * 6;

  return (
    <section className="gadget-card gadget-clock-card" aria-label="Gadget Relógio">
      <svg viewBox="0 0 120 120" className="gadget-clock-svg" aria-hidden="true">
        <defs>
          <radialGradient id="win7ClockBezel" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#6b8199" />
            <stop offset="45%" stopColor="#26374a" />
            <stop offset="100%" stopColor="#0f1824" />
          </radialGradient>
          <radialGradient id="win7ClockFace" cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="82%" stopColor="#edf3f8" />
            <stop offset="100%" stopColor="#cfdce8" />
          </radialGradient>
        </defs>

        <circle cx="60" cy="60" r="56" fill="url(#win7ClockBezel)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.6" />
        <circle cx="60" cy="60" r="47" fill="url(#win7ClockFace)" stroke="#7c96b0" strokeWidth="1.2" />

        {Array.from({ length: 12 }).map((_, idx) => {
          const deg = idx * 30;
          const isQuarter = idx % 3 === 0;
          return (
            <line
              key={idx}
              x1="60"
              y1={isQuarter ? 17 : 19}
              x2="60"
              y2={isQuarter ? 25 : 23}
              stroke={isQuarter ? "#17324d" : "#6c8299"}
              strokeWidth={isQuarter ? 2.4 : 1.4}
              strokeLinecap="round"
              transform={`rotate(${deg} 60 60)`}
            />
          );
        })}

        {/* Hour hand */}
        <line
          x1="60"
          y1="63"
          x2="60"
          y2="34"
          stroke="#132538"
          strokeWidth="3.4"
          strokeLinecap="round"
          transform={`rotate(${hourAngle} 60 60)`}
        />
        {/* Minute hand */}
        <line
          x1="60"
          y1="64"
          x2="60"
          y2="24"
          stroke="#1f3b57"
          strokeWidth="2.4"
          strokeLinecap="round"
          transform={`rotate(${minuteAngle} 60 60)`}
        />
        {/* Classic red second hand */}
        <line
          x1="60"
          y1="68"
          x2="60"
          y2="21"
          stroke="#d93226"
          strokeWidth="1.25"
          strokeLinecap="round"
          transform={`rotate(${secondAngle} 60 60)`}
        />
        <circle cx="60" cy="60" r="3.4" fill="#d93226" stroke="#ffffff" strokeWidth="1" />

        {/* Aero top glass gloss */}
        <path
          d="M20 45 A43 43 0 0 1 100 45 Q60 62 20 45 Z"
          fill="#ffffff"
          fillOpacity="0.22"
        />
      </svg>
      <span className="gadget-clock-caption">Santos, SP</span>
    </section>
  );
}

function WeatherGlyph({ icon, isDay }: { icon: WeatherData["icon"]; isDay: boolean }) {
  return (
    <svg width={44} height={44} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      {(icon === "sun" || icon === "partly") && (
        <circle
          cx={icon === "sun" ? 24 : 30}
          cy={icon === "sun" ? 24 : 18}
          r={icon === "sun" ? 11 : 8.5}
          fill={isDay ? "#ffd94a" : "#dbeafe"}
          stroke={isDay ? "#f59e0b" : "#93c5fd"}
          strokeWidth="1.6"
        />
      )}
      {icon !== "sun" && (
        <path
          d="M14 33h20.5a6.5 6.5 0 0 0 1.2-12.9A8.5 8.5 0 0 0 19.3 18a6.8 6.8 0 0 0-5.3 15z"
          fill="#f8fbff"
          stroke="#9dc2e0"
          strokeWidth="1.3"
        />
      )}
      {(icon === "rain" || icon === "storm") && (
        <g stroke="#60b6ff" strokeWidth="2" strokeLinecap="round">
          <line x1="17" y1="36" x2="15" y2="41" />
          <line x1="24" y1="36" x2="22" y2="41" />
          <line x1="31" y1="36" x2="29" y2="41" />
        </g>
      )}
    </svg>
  );
}

function WeatherGadget() {
  const [weather, setWeather] = useState<WeatherData>({
    city: "Santos, SP",
    temp: 26,
    min: 21,
    max: 29,
    condition: "Parcialmente nublado",
    icon: "partly",
    isDay: true,
  });

  useEffect(() => {
    let active = true;
    fetch("/api/weather")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: WeatherData | null) => {
        if (active && data && typeof data.temp === "number") {
          setWeather(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="gadget-card gadget-weather" aria-label="Gadget Clima">
      <div className="gadget-weather-top">
        <div className="gadget-weather-temp-wrap">
          <span className="gadget-weather-temp">{weather.temp}°</span>
          <span className="gadget-weather-city">{weather.city}</span>
        </div>
        <WeatherGlyph icon={weather.icon} isDay={weather.isDay} />
      </div>
      <div className="gadget-weather-bottom">
        <span>{weather.condition}</span>
        <span>
          {weather.min}° / {weather.max}°
        </span>
      </div>
    </section>
  );
}

function CalendarGadget() {
  const [now, setNow] = useState<Date | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const current = now ?? new Date(2026, 10, 25);
  const dayNum = current.getDate();
  const weekday = current.toLocaleDateString("pt-BR", { weekday: "long" });
  const monthYear = current.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  const year = current.getFullYear();
  const month = current.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return (
    <section className="gadget-card gadget-calendar" aria-label="Gadget Calendário">
      <button
        type="button"
        className="gadget-cal-header"
        onClick={() => setExpanded((v) => !v)}
        title={expanded ? "Ver folha do dia" : "Expandir calendário do mês"}
      >
        <span>{monthYear}</span>
        <span className="gadget-cal-toggle">{expanded ? "▴" : "▾"}</span>
      </button>

      {expanded ? (
        <div className="gadget-cal-month">
          <div className="gadget-cal-weekdays">
            {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="gadget-cal-grid">
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const d = idx + 1;
              return (
                <span key={d} className={`gadget-cal-cell ${d === dayNum ? "is-today" : ""}`}>
                  {d}
                </span>
              );
            })}
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="gadget-cal-day"
          onClick={() => setExpanded(true)}
          title="Clique para abrir o mês completo"
        >
          <span className="gadget-cal-number">{dayNum}</span>
          <span className="gadget-cal-weekday">{weekday}</span>
        </button>
      )}
    </section>
  );
}

function GitHubMeterGadget() {
  const openWindow = useWindowStore((s) => s.openWindow);
  const [stats, setStats] = useState<GitHubActivityData>({
    username: "edsonarauj0",
    publicRepos: 18,
    recentEvents: 24,
    activityPercent: 72,
    lastRepo: "website-edsonaraujo",
    heatmap: [1, 2, 0, 3, 2, 1, 0, 2, 4, 3, 2, 1, 3, 4],
  });

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubActivityData | null) => {
        if (active && data && typeof data.activityPercent === "number") {
          setStats(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Radial gauge needle from -120deg (0%) to +120deg (100%)
  const needleAngle = -120 + (Math.min(100, Math.max(0, stats.activityPercent)) / 100) * 240;

  return (
    <section className="gadget-card gadget-github" aria-label="Gadget Medidor de Atividade do GitHub">
      <div className="gadget-gh-header">
        <span>GitHub Meter</span>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="gadget-gh-user">
          @{stats.username}
        </a>
      </div>

      <div className="gadget-gh-dial-row">
        <svg viewBox="0 0 110 86" className="gadget-gh-dial" aria-hidden="true">
          <defs>
            <radialGradient id="ghDialBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#1e3650" />
              <stop offset="100%" stopColor="#09131f" />
            </radialGradient>
            <linearGradient id="ghArcGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          <circle cx="55" cy="50" r="38" fill="url(#ghDialBg)" stroke="#7098be" strokeWidth="1.6" />
          <path
            d="M 26 67 A 33 33 0 1 1 84 67"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 26 67 A 33 33 0 1 1 84 67"
            fill="none"
            stroke="url(#ghArcGrad)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeDasharray="152"
            strokeDashoffset={152 - (152 * stats.activityPercent) / 100}
          />
          {/* Needle */}
          <g transform={`rotate(${needleAngle} 55 50)`}>
            <line x1="55" y1="53" x2="55" y2="22" stroke="#ff6b4a" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <circle cx="55" cy="50" r="4.5" fill="#d9eefc" stroke="#18324d" strokeWidth="1.2" />
          <text x="55" y="74" textAnchor="middle" fill="#a8e6ff" fontSize="11" fontWeight="700">
            {stats.activityPercent}%
          </text>
        </svg>

        <div className="gadget-gh-stats">
          <div>
            <strong>{stats.publicRepos}</strong>
            <span>repos</span>
          </div>
          <div>
            <strong>{stats.recentEvents}</strong>
            <span>eventos</span>
          </div>
        </div>
      </div>

      <div className="gadget-gh-heatmap" title="Atividade recente nos últimos 14 dias">
        {stats.heatmap.map((val, idx) => {
          const level = val === 0 ? 0 : val === 1 ? 1 : val === 2 ? 2 : val === 3 ? 3 : 4;
          return <span key={idx} className={`gh-cell lv-${level}`} />;
        })}
      </div>

      <button
        type="button"
        className="gadget-gh-open-btn"
        onClick={() => openWindow("computer")}
        title="Explorar estrutura dos projetos Git em Computador"
      >
        📁 Explorar projetos Git
      </button>
    </section>
  );
}

export function DesktopGadgets() {
  const showGadgets = useWindowStore((s) => s.showGadgets);
  const toggleGadgets = useWindowStore((s) => s.toggleGadgets);

  return (
    <aside
      className={`desktop-gadgets-sidebar ${showGadgets ? "" : "is-collapsed"}`}
      aria-label="Gadgets da área de trabalho"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="gadgets-bar-control">
        <button
          type="button"
          className="gadgets-toggle-pill"
          onClick={toggleGadgets}
          title={showGadgets ? "Ocultar gadgets laterais" : "Mostrar gadgets do Windows 7"}
        >
          {showGadgets ? "Ocultar Gadgets ✕" : "◫ Gadgets"}
        </button>
      </div>

      {showGadgets && (
        <div className="gadgets-stack">
          <AnalogClockGadget />
          <WeatherGadget />
          <CalendarGadget />
          <GitHubMeterGadget />
        </div>
      )}
    </aside>
  );
}
