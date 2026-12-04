import { RequestForm } from "@/components/request-form";
import { serviceCodes } from "@/lib/catalog";

export const metadata = { title: "Request service" };

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  return <main id="main" className="wrap request-page"><p className="eyebrow">Raleigh Mobile Auto Repair</p>
    <h1>Request service</h1><p>Tell Marvin about your vehicle. He’ll review the request and contact you to confirm availability.</p>
    <RequestForm initialService={serviceCodes.find(code => code === service)} />
  </main>;
}
