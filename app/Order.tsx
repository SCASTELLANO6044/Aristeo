"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cakes, formats, whatsapp, type Cake } from "./bakery";

const euros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
});

type Selection = { cake: Cake; size: number };

function Receipt({ cake: initialCake, size: initialSize, onClose }: Selection & { onClose?: () => void }) {
  const [cake, setCake] = useState(initialCake);
  const [size, setSize] = useState(initialSize);
  const price = euros.format(cake.prices[size]);
  const item = size === 0 ? "una porción" : `una tarta ${formats[size].label}`;
  const message = `¡Hola, Aristeo! Quería encargar ${item} de ${cake.name} (${price}) para recoger en Triana. ¿Me confirman la disponibilidad?`;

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
      {cake.image ? (
        <Image key={cake.id} src={cake.image} alt={cake.name} width={280} height={280} />
      ) : (
        <strong className="cake-name">
          {cake.name.replace("®", "")}
          {cake.name.endsWith("®") && <sup>®</sup>}
        </strong>
      )}
      {cake.description && <p aria-live="polite">{cake.description}</p>}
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
        <select value={formats[size].label} onChange={(event) => setSize(event.target.selectedIndex)}>
          {formats.map(({ label }) => <option key={label}>{label}</option>)}
        </select>
      </label>
      <div className="confirm">
        <output>Total: {price}</output>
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

function PriceList({ onSelect }: { onSelect: (selection: Selection) => void }) {
  const prices = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="link" aria-haspopup="dialog" onClick={() => prices.current?.showModal()}>
        Ver los {cakes.length} sabores y precios
      </button>
      <dialog
        className="price-list"
        ref={prices}
        aria-labelledby="prices-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) prices.current?.close();
        }}
      >
        <div>
          <div className="price-heading">
            <h3 id="prices-title">Carta completa</h3>
            <button className="close" aria-label="Cerrar carta" onClick={() => prices.current?.close()}>
              ×
            </button>
          </div>
          <p>Elige un precio para hacer tu pedido.</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Sabor</th>
                {formats.map(({ name, diameter }) => (
                  <th scope="col" key={name}>
                    {name}{diameter && <> <span>({diameter} cm)</span></>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cakes.map((cake) => (
                <tr key={cake.id}>
                  <th scope="row">{cake.name}</th>
                  {cake.prices.map((price, size) => (
                    <td key={formats[size].name}>
                      <button
                        aria-label={`${cake.name}, ${formats[size].label}, ${euros.format(price)}`}
                        aria-haspopup="dialog"
                        onClick={() => onSelect({ cake, size })}
                      >
                        {euros.format(price)}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </>
  );
}

export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selection, setSelection] = useState<Selection | null>(null);

  function chooseCake(selection: Selection) {
    setSelection(selection);
    dialog.current?.showModal();
  }

  return (
    <section className="menu inset" id="carta" aria-labelledby="menu-title">
      <div className="intro">
        <h2 id="menu-title" data-reveal>
          Nuestras tartas
        </h2>
        <div>
          <p>Por porciones o enteras.</p>
          <PriceList onSelect={chooseCake} />
        </div>
      </div>
      <div className="grid">
        {cakes.map((cake) => cake.image && (
          <button
            key={cake.id}
            className="cake"
            onClick={() => chooseCake({ cake, size: 0 })}
            aria-haspopup="dialog"
          >
            <Image src={cake.image} alt="" width={500} height={500} />
            <span className="cake-name">{cake.name}</span>
            <span aria-hidden="true">+</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Encargar una tarta"
        onClose={() => setSelection(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {selection && <Receipt {...selection} onClose={() => dialog.current?.close()} />}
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
          <Receipt cake={cakes[0]} size={0} />
        </div>
      </div>
    </section>
  );
}
