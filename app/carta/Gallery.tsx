import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { cakes, euros, formats, type Cake } from "../bakery";
import { useCarousel } from "./useCarousel";

const featured = cakes.filter((cake): cake is Cake & { image: string } => Boolean(cake.image));
const number = (value: number) => String(value).padStart(2, "0");

function Arrow() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Controls({ move }: { move: (step: number) => void }) {
  return (
    <div className="plate-controls">
      <button aria-label="Tarta anterior" onClick={() => move(-1)}><Arrow /></button>
      <button aria-label="Tarta siguiente" onClick={() => move(1)}><Arrow /></button>
    </div>
  );
}

function Flavor({ index }: { index: number }) {
  const cake = featured[index];
  return (
    <div className="flavor" aria-live="polite" aria-atomic="true">
      <span className="flavor-number">{number(index + 1)} / {number(featured.length)}</span>
      <h3 className="cake-name" key={cake.id} aria-label={cake.name}>
        {Array.from(cake.name, (char, i) => (
          <span key={i} style={{ animationDelay: `${i * 19}ms` }} aria-hidden="true">{char}</span>
        ))}
      </h3>
      <p key={cake.description}>{cake.description}</p>
    </div>
  );
}

type GalleryProps = {
  onSelect: (selection: { cake: Cake; size: number }) => void;
  children: ReactNode;
};

export function Gallery({ children, onSelect }: GalleryProps) {
  const { index, expanded, ready, move, select, toggle, stage, panel } = useCarousel(featured);
  const open = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cake = featured[index];

  useEffect(() => {
    if (expanded) close.current?.focus({ preventScroll: true });
  }, [expanded]);

  function back() {
    toggle(false);
    requestAnimationFrame(() => open.current?.focus({ preventScroll: true }));
  }

  return (
    <div
      className="gallery"
      data-expanded={expanded}
      data-flavor={cake.id}
      onKeyDown={event => {
        if (event.target instanceof Element && event.target.closest("dialog")) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
        if (event.key === "Escape" && expanded) back();
      }}
    >
      {!ready && (
        <div className="plate-preview">
          <Image src={cake.image} alt="" width={500} height={500} />
        </div>
      )}
      <canvas
        {...stage}
        tabIndex={-1}
        aria-label={`Tarta ${cake.name}`}
        onPointerMove={event => {
          stage.onPointerMove(event);
          const { offsetX, offsetY } = event.nativeEvent;
          cursor.current!.style.transform = `translate3d(${offsetX}px,${offsetY}px,0)`;
        }}
      />
      <div className="plate-cursor" aria-hidden="true" ref={cursor}>
        {expanded ? (ready ? "Gira" : cake.name) : "Arrastra"}
      </div>
      <div className="gallery-heading" inert={expanded}>
        <h2 id="menu-title">Nuestras tartas</h2>
        {children}
      </div>
      <div className="gallery-footer" inert={expanded}>
        <Flavor index={index} />
        <div className="plate-steps">
          {featured.map((item, i) => (
            <button
              key={item.id}
              aria-label={item.name}
              aria-current={index === i}
              onClick={() => select(i)}
            />
          ))}
        </div>
        <div className="gallery-actions">
          <Controls move={move} />
          <button className="view-cake" ref={open} onClick={() => toggle(true)}>
            Ver tarta <span><Arrow /></span>
          </button>
        </div>
      </div>
      <aside className="flavor-detail" ref={panel} aria-label="Formatos y precios" inert={!expanded}>
        <button className="exit-detail" ref={close} onClick={back} aria-label="Volver a las tartas">
          ×
        </button>
        <Flavor index={index} />
        <div className="flavor-prices">
          {formats.map(({ label }, size) => (
            <button key={label} aria-haspopup="dialog" onClick={() => onSelect({ cake, size })}>
              {label} <span>{euros.format(cake.prices[size])}</span> <Arrow />
            </button>
          ))}
        </div>
        <div className="detail-navigation">
          <Controls move={move} />
          {ready && <span>Arrastra para girar la tarta</span>}
        </div>
      </aside>
    </div>
  );
}
