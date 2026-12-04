import Link from "next/link";
import { serviceCodes, services } from "@/lib/catalog";

export function ServiceList() {
  return <section id="services" aria-labelledby="services-heading" className="wrap service-section">
    <h2 id="services-heading">Repair services</h2>
    <ul className="service-grid">{serviceCodes.map(code => <li key={code}>
      <Link href={{ pathname: "/request", query: { service: code } }}>
        <div className="flex items-center justify-between gap-4"><h3>{services[code].name}</h3><span aria-hidden="true" className="text-gold">↗</span></div>
        <p>{services[code].detail}</p>
      </Link>
    </li>)}</ul>
  </section>;
}
