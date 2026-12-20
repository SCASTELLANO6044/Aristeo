import { directions, hours } from "./bakery";

export function Visit() {
  return (
    <section className="visit inset" id="visitanos" aria-label="Visítanos">
      <div>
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
      <div className="visit-box" aria-hidden="true" />
      <div className="schedule">
        <h3>// Horario</h3>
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
