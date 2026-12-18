"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { directions, hours } from "./bakery";

const canaryTime = new Intl.DateTimeFormat("es-ES", {
  timeZone: "Atlantic/Canary",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(canaryTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);

  const [hour, minute] = time.split(":").map(Number);

  return (
    <div className="clock">
      <svg viewBox="-150 -150 300 300" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => (
          <line
            key={i}
            y1="-142"
            y2={i % 5 ? -137 : -130}
            stroke="currentColor"
            strokeWidth={i % 5 ? 0.6 : 1.5}
            transform={`rotate(${i * 6})`}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <text
            key={i}
            textAnchor="middle"
            dominantBaseline="central"
            transform={`rotate(${i * 30}) translate(0 -112) rotate(${-i * 30})`}
          >
            {i || 12}
          </text>
        ))}
      </svg>
      <Image src="/pistacho.webp" alt="" width={300} height={300} />
      {time && (
        <svg viewBox="-150 -150 300 300" aria-hidden="true" strokeLinecap="round">
          <line
            y2="-67"
            stroke="currentColor"
            strokeWidth="5"
            transform={`rotate(${hour * 30 + minute / 2})`}
          />
          <line
            y2="-95"
            stroke="currentColor"
            strokeWidth="3"
            transform={`rotate(${minute * 6})`}
          />
          <circle r="5" fill="var(--orange)" />
        </svg>
      )}
      <span className="mono">
        Hora canaria · <time>{time || "––:––"}</time>
      </span>
    </div>
  );
}

export function Visit() {
  return (
    <section className="visit inset" id="visitanos" aria-label="Visítanos">
      <div>
        <h2 className="mono">// Visítanos</h2>
        <p>
          Calle Arena, 4<br />
          Triana, Las Palmas
          <br />
          de Gran Canaria
        </p>
        <a className="link" href={directions}>
          Cómo llegar
        </a>
      </div>
      <Clock />
      <div className="schedule">
        <h3 className="mono">// Horario</h3>
        <dl>
          {hours.map(({ days, time }) => (
            <div key={days}>
              <dt>{days}</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
