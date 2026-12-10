import Image from "next/image";
import { clients } from "@/lib/clients";
import { Modal } from "./site-shell";

export function ClientShowcase() {
  return (
    <section className="client-showcase" aria-label="Client businesses">
      <div className="container">
        <div className="client-section-header">
          <h2>In good company.</h2>
          <p>A selection of the businesses we’ve worked with.</p>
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
      </div>
    </section>
  );
}
