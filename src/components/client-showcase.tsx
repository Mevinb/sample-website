import Image from "next/image";
import { clients } from "@/lib/clients";
import { Modal } from "./site-shell";

export function ClientShowcase() {
  return (
    <section className="client-showcase" aria-labelledby="client-heading">
      <div className="container">
        <div className="client-section-header">
          <div>
            <p className="eyebrow">BUSINESSES WE’VE WORKED WITH</p>
            <h2 id="client-heading">
              Good company.
              <br />
              <span className="accent-text">A shared way forward.</span>
            </h2>
          </div>
          <p>
            A selection of the businesses that have chosen Prime Axis Solutions
            for their journey.
          </p>
        </div>
        <div className="client-logo-grid">
          {clients.map((client) => (
            <Modal
              key={client.src}
              title={client.name}
              trigger={
                <>
                  <Image
                    src={client.src}
                    alt={client.name}
                    width={client.width}
                    height={client.height}
                    sizes="(max-width: 767px) 42vw, 21vw"
                  />
                  <span className="client-expand" aria-hidden="true">
                    +
                  </span>
                </>
              }
              triggerClass="client-logo-tile"
            >
              <div className="client-logo-preview">
                <Image
                  src={client.src}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  sizes="440px"
                />
              </div>
            </Modal>
          ))}
        </div>
        <div className="client-wall-footer">
          <span className="client-wall-rule" />
          <p>Different businesses. Individual ambitions. Our full attention.</p>
        </div>
      </div>
    </section>
  );
}
