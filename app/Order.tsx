"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cakes, whatsapp, type Cake } from "./bakery";

function Receipt({ initialCake, onClose }: { initialCake: Cake; onClose?: () => void }) {
  const [cake, setCake] = useState(initialCake);
  const [size, setSize] = useState("Porción");
  const item = size === "Porción" ? "una porción" : "una tarta entera";
  const message = `¡Hola, Aristeo! Quería encargar ${item} para recoger en Triana. Sabor: ${cake.name}. ¿Me confirman el precio y la disponibilidad?`;

  return (
    <div className="receipt">
      {onClose && (
        <button className="close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
      )}
      <h3 aria-label="Aristeo · Obrador">
        <span className="brand-mark" />
      </h3>
      <Image key={cake.id} src={`/${cake.id}.webp`} alt={cake.name} width={280} height={280} />
      <p aria-live="polite">{cake.description}</p>
      <label>
        Sabor
        <select value={cake.id} onChange={(event) => setCake(cakes[event.target.selectedIndex])}>
          {cakes.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Formato
        <select value={size} onChange={(event) => setSize(event.target.value)}>
          <option>Porción</option>
          <option>Tarta entera</option>
        </select>
      </label>
      <div className="confirm">
        <span>Confirma precio y disponibilidad con el obrador.</span>
        <a
          href={`${whatsapp}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pedir por WhatsApp
        </a>
      </div>
      <div className="barcode" aria-hidden="true" />
      <small>Calle Arena, 4 · Triana</small>
    </div>
  );
}

export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [cake, setCake] = useState<Cake | null>(null);

  function chooseCake(selection: Cake) {
    setCake(selection);
    dialog.current?.showModal();
  }

  return (
    <section className="menu inset" id="carta" aria-labelledby="menu-title">
      <p className="mono">// La carta</p>
      <div className="intro">
        <h2 id="menu-title" data-reveal>
          Nuestras
          <br />
          tartas
        </h2>
        <p>
          Por porciones o enteras.
          <br />
          Elige tu favorita.
        </p>
      </div>
      <div className="grid">
        {cakes.map((cake) => (
          <button
            key={cake.id}
            className="cake"
            onClick={() => chooseCake(cake)}
            aria-haspopup="dialog"
          >
            <Image src={`/${cake.id}.webp`} alt="" width={500} height={500} />
            <span className="mono">{cake.name}</span>
            <span aria-hidden="true">+</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Encargar una tarta"
        onClose={() => setCake(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {cake && <Receipt initialCake={cake} onClose={() => dialog.current?.close()} />}
      </dialog>
    </section>
  );
}

export function Order() {
  return (
    <section className="order inset" id="pedido" aria-labelledby="order-title">
      <h2 id="order-title" data-reveal>
        Haz tu
        <br />
        pedido
      </h2>
      <div className="printer">
        <div className="paper">
          <Receipt initialCake={cakes[0]} />
        </div>
      </div>
    </section>
  );
}
