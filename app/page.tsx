import Image from "next/image";
import { Brand } from "./Brand";
import { HeroBoxSide } from "./HeroBoxSide";
import { Menu, Order } from "./Order";
import { Visit } from "./Visit";
import { Motion } from "./Motion";
import { Unboxing } from "./unboxing/Unboxing";
import { directions, instagram, whatsapp } from "./bakery";

function Header() {
  return (
    <header className="inset">
      <nav aria-label="Principal">
        <a href="#carta">Carta</a>
        <a href="#visitanos">Visítanos</a>
        <a href="#obrador">El obrador</a>
      </nav>
      <Brand />
      <a className="order-link" href="#pedido" aria-label="Haz tu pedido">
        <span>Haz tu pedido</span>
        <svg
          width="20"
          height="22"
          viewBox="0 0 20 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M2.5 6.5h15l1 14h-17zM6.5 9V5a3.5 3.5 0 1 1 7 0v4" />
        </svg>
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero inset" id="inicio">
      <div className="hero-art">
        <div className="hero-product">
          <div className="hero-cutout">
            <Image
              src="/portada.webp"
              width={1536}
              height={1024}
              alt="Porción de tarta de queso clásica junto a la caja de Aristeo con tapa crema y laterales estampados en rojo"
              preload
            />
            <HeroBoxSide />
          </div>
          <a className="featured" href="#carta" aria-label="Ver la Clásica en la carta">
            <span className="label">
              Nuestra clásica<strong>Flor de Guía</strong>Ver la carta
            </span>
          </a>
        </div>
      </div>
      <div className="headline">
        <h1>
          Tartas de <span>queso</span> artesanales
        </h1>
        <p className="tagline">Quesos de Gran Canaria, base de galleta y un centro cremoso.</p>
      </div>
      <div className="details label">
        <a href="#visitanos">
          Abrimos todos
          <br />
          los días
        </a>
        <a href={directions}>
          Calle Arena, 4<br />
          Triana, Las Palmas
        </a>
        <div>
          <a href={instagram}>Instagram</a>
          <a href={whatsapp}>WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="unboxing" aria-labelledby="story-title">
      <div id="obrador" />
      <div className="story inset">
        <Image src="/obrador-canaria.webp" width={1254} height={1254} alt="Tarta Canaria con queso curado" />
        <h2 id="story-title">
          De la cocina de casa
          <br />a la calle Arena.
        </h2>
        <p className="story-copy">
          Somos Carlos y Patricia. Empezamos haciendo tartas de queso en casa. Hoy las horneamos en
          Triana, con quesos de la isla como el Flor de Guía y el curado de Pajonales.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Hero />
            <Menu />
            <Unboxing>
              <Visit />
              <Story />
            </Unboxing>
            <Order />
          </main>
          <footer className="inset label">
            <Brand />
            <a href={instagram}>Instagram</a>
            <a href={whatsapp}>WhatsApp</a>
            <a href="#inicio">Volver arriba</a>
          </footer>
        </div>
      </div>
      <Motion />
    </>
  );
}
