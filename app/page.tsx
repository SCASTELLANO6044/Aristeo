import Image from "next/image";
import { Brand } from "./Brand";
import { Menu, Order } from "./Order";
import { Visit } from "./Visit";
import { Motion } from "./Motion";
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
              alt="Porción de tarta de queso clásica junto a una caja naranja de Aristeo"
              preload
            />
          </div>
          <a className="featured" href="#carta" aria-label="Ver la Clásica en la carta">
            <span className="mono">
              Nuestra clásica<strong>Flor de Guía</strong>Ver la carta
            </span>
          </a>
        </div>
      </div>
      <div className="headline">
        <p className="mono">// Obrador en Triana</p>
        <h1>
          Tartas
          <br />
          de queso <em>artesanales</em>
        </h1>
        <p className="tagline">Quesos de Gran Canaria, base de galleta y un centro cremoso.</p>
        <a className="link" href="#carta">
          Ver la carta <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="details mono">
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
    <section className="story inset" id="obrador" aria-labelledby="story-title">
      <p className="mono">// El obrador</p>
      <h2 id="story-title" data-reveal>
        De la cocina de casa
        <br />a la calle Arena.
      </h2>
      <Image src="/canaria.webp" width={627} height={627} alt="Tarta Canaria con queso curado" />
      <p className="story-copy">
        Somos Carlos y Patricia. Empezamos haciendo tartas de queso en casa. Hoy las horneamos en
        Triana, con quesos de la isla como el Flor de Guía y el curado de Pajonales.
      </p>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Visit />
        <Story />
        <Order />
      </main>
      <footer className="inset mono">
        <Brand />
        <a href={instagram}>Instagram</a>
        <a href={whatsapp}>WhatsApp</a>
        <a href="#inicio">Volver arriba</a>
      </footer>
      <Motion />
    </>
  );
}
