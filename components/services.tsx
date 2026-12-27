import ServiceGrid from "@/components/serviceGrid";
import { services } from "@/lib/services";

export default function Serv() {
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="shell">
        <h2 id="services-title" className="h-section">
          Nos services
        </h2>
        <p className="lead mb-12 mt-4">
          Un dispositif adapté à votre lieu, à votre public et à vos horaires.
        </p>
        <ServiceGrid items={services} />
      </div>
    </section>
  );
}
