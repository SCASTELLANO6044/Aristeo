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

type PrinterProps = Selection & { onClose?: () => void };

function OrderPrinter({ cake: initialCake, size: initialSize, onClose }: PrinterProps) {
  const [cake, setCake] = useState(initialCake);
  const [size, setSize] = useState(initialSize);
  const [prepared, setPrepared] = useState(false);
  const printer = useRef<HTMLDivElement>(null);
  const format = formats[size].label;
  const price = euros.format(cake.prices[size]);
  const item = size === 0 ? "una porción" : `una tarta ${format}`;
  const message = `¡Hola, Aristeo! Quería encargar ${item} de ${cake.name} (${price}) para recoger en Triana. ¿Me confirman la disponibilidad?`;

  function showTicket(ready: boolean) {
    setPrepared(ready);
    printer.current?.focus({ preventScroll: true });
    printer.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="printer" ref={printer} tabIndex={-1} data-prepared={prepared}>
      <div className="printer-head">
        <span role="status">{prepared ? "Resumen del pedido" : "Su pedido"}</span>
        {onClose && (
          <button className="close" onClick={onClose} aria-label="Cerrar">
            ×
          </button>
        )}
      </div>
      <div className="paper">
        <form
          className="receipt"
          onFocus={(event) => {
            for (const animation of event.currentTarget.getAnimations()) animation.finish();
          }}
          onSubmit={(event) => {
            event.preventDefault();
            showTicket(true);
          }}
        >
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
          {prepared ? (
            <>
              <p className="ticket-stamp">Para recoger</p>
              <div className="ticket-row">Sabor <strong>{cake.name}</strong></div>
              <div className="ticket-row">Formato <strong>{format}</strong></div>
            </>
          ) : (
            <>
              {cake.description && <p aria-live="polite">{cake.description}</p>}
              <label className="ticket-row">
                Sabor
                <select value={cake.id} onChange={(event) => setCake(cakes[event.target.selectedIndex])}>
                  {cakes.map(({ id, name }) => (
                    <option key={id} value={id}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="ticket-row">
                Formato
                <select value={format} onChange={(event) => setSize(event.target.selectedIndex)}>
                  {formats.map(({ label }) => <option key={label}>{label}</option>)}
                </select>
              </label>
            </>
          )}
          <div className="confirm">
            <output>Total: {price}</output>
            {prepared ? (
              <>
                <button type="button" className="edit-order" onClick={() => showTicket(false)}>
                  Editar
                </button>
                <a
                  className="order-action"
                  href={`${whatsapp}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedir por WhatsApp
                </a>
              </>
            ) : (
              <button type="submit" className="order-action">Preparar pedido</button>
            )}
          </div>
          <div className="barcode" aria-hidden="true" />
          <small>Calle Arena, 4 · Triana</small>
        </form>
      </div>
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
        {selection && <OrderPrinter {...selection} onClose={() => dialog.current?.close()} />}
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
      <OrderPrinter cake={cakes[0]} size={0} />
    </section>
  );
}
