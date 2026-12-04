import Image from "next/image";
import Link from "next/link";
import { ServiceList } from "@/components/service-list";

export default function Home() {
  return <main id="main"><section aria-labelledby="hero-title" className="hero"><div className="wrap hero-inner">
    <div className="hero-copy"><p className="eyebrow">Raleigh, North Carolina</p>
      <h1 id="hero-title"><span>Mobile</span>Auto Repair</h1>
      <p className="strap">Shop-Quality Service at Your Door</p>
      <p className="intro">Marvin Little brings 20+ years of automotive experience to your driveway.</p>
      <Link href="/request" className="button">Request service <span aria-hidden="true">→</span></Link>
    </div>
    <figure className="emblem"><Image src="/brand-mark.svg" alt="" width={200} height={224} priority />
      <figcaption>Professional Service.<br />Wherever You Are.</figcaption></figure>
  </div></section><ServiceList /></main>;
}
